import Link from "next/link";
import { links } from "./lib/links";
import Image from "next/image";

export default function Home() {

  return (
    <main className="flex flex-1 flex-col items-center p-24 space-y-4">
      <Image
        src="/picture-of-hadi.jpeg"
        alt="Profile picture"
        width={160}
        height={160}
        loading="eager"
        className="m-4 h-40 w-40 rounded-full object-cover object-center"
      />
      <h1 className="font-serif text-xl font-bold">Hey, I'm Hadi!</h1>
      <hr className="w-48 border-foreground/20" />
      {renderLinks()}
    </main>
  )
}

function renderLinks() {


  const linkBlock = links.map((link) => {
    return (
      <Link
        key={link.label}
        href={link.href}
        {...link.newTab && { target: "_blank", rel: "noopener noreferrer" }}
        className="font-serif rounded-md px-2 py-1 text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground"
      >
        {link.label}
      </Link>
    );
  });

  return linkBlock;
}
