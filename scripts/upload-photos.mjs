// Uploads the processed photos (from process-photos.mjs) to the PUBLIC Blob store
// and writes app/lib/photos.json for the site to read.
//
// Usage: node --env-file=.env.local scripts/upload-photos.mjs
//
// Needs the public store's read-write token in .env.local, as either
// BLOB_PUBLIC_TOKEN or HKHIR_BLOB_READ_WRITE_TOKEN.

import fs from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";

const IN_DIR = process.env.PHOTOS_OUT_DIR || "/tmp/hadikhir-photos";
const token = process.env.BLOB_PUBLIC_TOKEN || process.env.HKHIR_BLOB_READ_WRITE_TOKEN;
if (!token) throw new Error("No public Blob token found in .env.local");
if (token === process.env.BLOB_STAGING_TOKEN) {
  throw new Error("The public token is the same as the staging token. Refusing to publish.");
}

const manifest = JSON.parse(await fs.readFile(path.join(IN_DIR, "manifest.json"), "utf8"));
console.log(`Uploading ${manifest.length} photos...\n`);

const out = [];
for (const photo of manifest) {
  const body = await fs.readFile(path.join(IN_DIR, photo.file));
  const blob = await put(`photos/${photo.file}`, body, {
    access: "public",
    token,
    contentType: "image/jpeg",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60 * 60 * 24 * 365,
  });

  const { file, ...rest } = photo;
  out.push({ ...rest, src: blob.url });
  console.log(`ok  ${photo.slug}`);
}

await fs.writeFile("app/lib/photos.json", JSON.stringify(out, null, 2) + "\n");
console.log(`\nWrote app/lib/photos.json (${out.length} photos)`);
console.log(`Example URL: ${out[0].src}`);
