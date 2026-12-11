import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPhoto, photos } from "../../lib/photos";

const linkClass =
  "text-foreground/70 underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground";

export function generateStaticParams() {
  return photos.map((photo) => ({ slug: photo.slug }));
}

// The page itself is synchronous, so the shell (container + back link) is
// prerendered. Reading `params` happens inside Suspense, in <PhotoView />.
export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center gap-6 px-4 py-8 sm:px-8 sm:py-12">
      <Suspense fallback={<PhotoFallback />}>
        <PhotoView params={params} />
      </Suspense>
    </main>
  );
}

function PhotoFallback() {
  return (
    <>
      <div className="flex w-full items-center justify-between text-sm">
        <Link href="/photos" className={linkClass}>
          ← All photos
        </Link>
      </div>
      <div className="h-[60vh] w-full" aria-hidden="true" />
    </>
  );
}

async function PhotoView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const photo = getPhoto(slug);
  if (!photo) notFound();

  // Photos are sorted newest first.
  const index = photos.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? photos[index - 1] : undefined;
  const older = index < photos.length - 1 ? photos[index + 1] : undefined;

  const settings = [photo.aperture, photo.shutter, photo.iso, photo.focalLength]
    .filter(Boolean)
    .join(" · ");

  const details = [
    { label: "Camera", value: photo.camera },
    { label: "Lens", value: photo.lens },
    { label: "Settings", value: settings },
  ].filter((d) => d.value);

  return (
    <>
      <div className="flex w-full items-center justify-between text-sm">
        <Link href="/photos" className={linkClass}>
          ← All photos
        </Link>
        <nav aria-label="Photo navigation" className="flex gap-6">
          {newer ? (
            <Link href={`/photos/${newer.slug}`} className={linkClass}>
              ← Newer
            </Link>
          ) : null}
          {older ? (
            <Link href={`/photos/${older.slug}`} className={linkClass}>
              Older →
            </Link>
          ) : null}
        </nav>
      </div>

      <Image
        src={photo.src}
        alt={photo.takenAt ? `Photo taken ${photo.takenAt}` : "Photo"}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 1024px) 960px, 100vw"
        loading="eager"
        className="h-auto max-h-[75vh] w-auto max-w-full object-contain"
      />

      {details.length > 0 && (
        <dl className="w-full max-w-md border border-foreground/20 p-4 text-sm">
          {details.map((d) => (
            <div key={d.label} className="flex justify-between gap-4 py-1">
              <dt className="text-foreground/60">{d.label}</dt>
              <dd className="text-right">{d.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}
