"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, newTab, children }: { href: string, newTab?: boolean, children: React.ReactNode }) {

  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      {...newTab && { target: "_blank", rel: "noopener noreferrer" }}
      className={`rounded-md px-2 py-1 text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground ${isActive ? "bg-foreground/10 text-foreground" : ""}`}
    >
      {children}
    </Link>
  );
}
