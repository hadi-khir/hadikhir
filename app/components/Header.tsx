import Link from "next/link";
import { navLinks } from "../lib/links";
import NavLink from "./NavLink";

export default function Header() {

  return (
    <header className="border-b border-foreground/20">
      <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between
        gap-x-4 gap-y-2 px-4 py-4 sm:px-8 lg:px-32 font-serif">
        <Link href="/" className="text-xl font-bold">
          Hadi Khir
        </Link>
        <ul className="flex flex-wrap gap-2">
          {navLinks.map((link) => {
            return (
              <li key={link.label}>
                <NavLink href={link.href} newTab={link.newTab}>
                  {link.label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
