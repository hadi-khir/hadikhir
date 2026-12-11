import Image from "next/image";
import Link from "next/link";
import { experience } from "../lib/experience";

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-12 sm:px-8">
      {/* Top: photo + paragraph */}
      <section className="grid items-stretch gap-8 md:grid-cols-[1fr_2fr]">
        <Image
          src="/hadi-with-horse.jpeg"
          alt="Photo of Hadi"
          width={900}
          height={1200}
          loading="eager"
          className="aspect-[4/5] w-full max-w-xs justify-self-center rounded-xl border border-foreground/20 object-cover"
        />
        <div className="font-serif text-lg flex flex-col justify-center space-y-4 p-8 leading-relaxed">
          <p>
            Hey there! I'm an engineer based in Canada, and I've worked on a wide
            range of projects, products, tools, and systems, from large
            enterprises to small startups. I love building things that make
            people's lives easier, working with teams that are passionate about
            what they do, and seeing an idea through end to end. Whatever I
            build, I try to keep a human touch. Check out my resume below if you're interested!
          </p>
          <p>
            Outside of tech, you can check out some of my{" "}
            <Link href="/writing" className="text-foreground/80 underline hover:text-foreground">writing</Link>
            {" "}or see some of my{" "}
            <Link href="/photos" className="text-foreground/80 underline hover:text-foreground">photos</Link>.
          </p>
        </div>
      </section>

      <hr className="mx-auto w-3/4 border-foreground/20" />

      {/* Resume */}
      <section className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">Experience</h2>
          <a
            href="/files/hadi-khir-resume.pdf"
            download="hadi-khir-resume.pdf"
            className="flex items-center gap-2 rounded-md px-3 py-1 text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Download Resume
          </a>
        </div>

        <ul className="flex flex-col gap-12">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.title}`}
              className="grid gap-4 sm:grid-cols-[1fr_2fr]"
            >
              <div className="flex flex-col gap-2">
                {job.logo && (
                  <Image
                    src={job.logo}
                    alt={`${job.company} logo`}
                    width={160}
                    height={40}
                    className="h-10 w-40 object-contain object-left"
                  />
                )}
                <p className="text-foreground/70">{job.title}</p>
              </div>

              <div>
                <p className="mb-2 text-right text-sm text-foreground/70">
                  {job.duration}
                </p>
                <p>{job.blurb}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
