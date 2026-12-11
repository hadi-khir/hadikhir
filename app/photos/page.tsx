import Image from "next/image";
import Link from "next/link";
import { photos } from "../lib/photos";

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-8 sm:py-12">
      <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {photos.map((photo, i) => (
          <li key={photo.slug} className="mb-3 break-inside-avoid sm:mb-4">
            <Link
              href={`/photos/${photo.slug}`}
              className="block transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <Image
                src={photo.src}
                alt={photo.takenAt ? `Photo taken ${photo.takenAt}` : "Photo"}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                loading={i < 8 ? "eager" : "lazy"}
                className="h-auto w-full"
              />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
