// Downloads originals from the PRIVATE staging Blob store, reads their metadata,
// then writes resized, metadata-stripped copies + a manifest to a local folder.
// Nothing is uploaded publicly by this script.
//
// Usage: node --env-file=.env.local scripts/process-photos.mjs
//
// Needs BLOB_STAGING_TOKEN in .env.local.

import fs from "node:fs/promises";
import path from "node:path";
import { list } from "@vercel/blob";
import exifr from "exifr";
import sharp from "sharp";

const OUT_DIR = process.env.PHOTOS_OUT_DIR || "/tmp/hadikhir-photos";
const MAX_EDGE = 2400;
const token = process.env.BLOB_STAGING_TOKEN;
if (!token) throw new Error("BLOB_STAGING_TOKEN is missing (put it in .env.local)");

// Hand-edit these in photo-overrides.json (keyed by slug) to fix guesses.
let overrides = {};
try {
  overrides = JSON.parse(await fs.readFile("scripts/photo-overrides.json", "utf8"));
} catch {}

const prettyMake = (make = "") =>
  make.replace(/\s*corporation\s*/i, "").replace(/\s*koki\s*/i, "").trim();

function camelCase(s) {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function formatCamera(make, model) {
  if (!model) return undefined;
  const m = prettyMake(make);
  // "NIKON" + "NIKON D5300" -> don't repeat the brand
  const modelClean = model.replace(new RegExp(`^${m}\\s*`, "i"), "").trim();
  const brand = m.toUpperCase() === m ? camelCase(m) : m;
  return `${brand} ${modelClean || model}`.trim();
}

const formatShutter = (t) =>
  t == null ? undefined : t < 1 ? `1/${Math.round(1 / t)}s` : `${t}s`;

// Best guesses when a file carries no camera metadata. We only guess the
// camera *type*. Aperture / shutter / ISO are never invented.
function guessFromFilename(slug) {
  if (/-img_\d+$/i.test(slug)) return { camera: "iPhone" };
  if (/noritsu|-roll\d/i.test(slug)) return { camera: "35mm film" };
  return {};
}

function dateFromSlug(slug) {
  const m = slug.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : undefined;
}

const { blobs } = await list({ token, limit: 1000 });
const photos = blobs
  .filter((b) => /\.(jpe?g|png|webp)$/i.test(b.pathname))
  .sort((a, b) => a.pathname.localeCompare(b.pathname));

await fs.mkdir(OUT_DIR, { recursive: true });
console.log(`Processing ${photos.length} photos -> ${OUT_DIR}\n`);

const manifest = [];
const gpsStripped = [];
const guessed = [];

for (const blob of photos) {
  const slug = path.basename(blob.pathname).replace(/\.[^.]+$/, "").toLowerCase();

  const res = await fetch(blob.url, { headers: { authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`Download failed (${res.status}): ${blob.pathname}`);
  const original = Buffer.from(await res.arrayBuffer());

  // 1. Read metadata from the ORIGINAL (before it's stripped).
  const exif = (await exifr.parse(original, { gps: true, tiff: true, exif: true, ifd0: true })) || {};
  if (exif.latitude != null) gpsStripped.push(slug);

  // 2. Resize + strip. sharp drops all metadata (EXIF/GPS/ICC) unless asked to keep it;
  //    .rotate() bakes the orientation in first so pictures aren't sideways.
  const { data, info } = await sharp(original)
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer({ resolveWithObject: true });

  // 3. Verify the output really has no GPS.
  const check = (await exifr.parse(data, { gps: true })) || {};
  if (check.latitude != null || check.longitude != null) {
    throw new Error(`GPS survived stripping for ${slug}. Aborting.`);
  }

  const outFile = `${slug}.jpg`;
  await fs.writeFile(path.join(OUT_DIR, outFile), data);

  // 4. Metadata (camera / lens / settings only).
  let camera = formatCamera(exif.Make, exif.Model);
  let lens = exif.LensModel || undefined;
  const settings = {
    aperture: exif.FNumber ? `f/${exif.FNumber}` : undefined,
    shutter: formatShutter(exif.ExposureTime),
    iso: exif.ISO ? `ISO ${exif.ISO}` : undefined,
    focalLength: exif.FocalLength ? `${Math.round(exif.FocalLength)}mm` : undefined,
  };

  let wasGuessed = false;
  if (!camera) {
    const g = guessFromFilename(slug);
    if (g.camera) {
      camera = g.camera;
      wasGuessed = true;
      guessed.push(`${slug} -> ${camera}`);
    }
  }
  // A film scanner is not the camera.
  if (exif.Make && /noritsu/i.test(exif.Make)) {
    camera = "35mm film";
    wasGuessed = true;
    guessed.push(`${slug} -> ${camera} (scanner EXIF ignored)`);
  }

  const takenAt = exif.DateTimeOriginal
    ? new Date(exif.DateTimeOriginal).toISOString().slice(0, 10)
    : dateFromSlug(slug);

  manifest.push({
    slug,
    file: outFile,
    width: info.width,
    height: info.height,
    takenAt,
    camera,
    lens,
    ...settings,
    ...(overrides[slug] || {}),
  });

  console.log(
    `${slug.padEnd(50)} ${info.width}x${info.height}  ${(data.length / 1e6).toFixed(2)}MB  ${camera ?? "(no camera info)"}`
  );
}

// Newest first.
manifest.sort((a, b) => (b.takenAt || "").localeCompare(a.takenAt || ""));
await fs.writeFile(path.join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2));

console.log(`\nDone. ${manifest.length} photos, manifest at ${path.join(OUT_DIR, "manifest.json")}`);
if (gpsStripped.length) console.log(`GPS found and stripped from: ${gpsStripped.join(", ")}`);
if (guessed.length) console.log(`\nBest-guess camera (edit in scripts/photo-overrides.json if wrong):\n  ${guessed.join("\n  ")}`);
