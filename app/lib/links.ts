export type SiteLink = {
  label: string;
  href: string;
  newTab?: boolean;
}

const twinsies: SiteLink = {
  label: "twinsies",
  href: "https://www.playtwinsies.com",
  newTab: true,
}

export const links: SiteLink[] = [
  twinsies,
  {
    label: "github",
    href: "https://github.com/hadi-khir",
    newTab: true,
  },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/hadi-khir/",
    newTab: true,
  },
  {
    label: "about",
    href: "/about",
    newTab: false,
  },
  {
    label: "contact",
    href: "mailto:",
    newTab: false,
  }
]

export const navLinks: SiteLink[] = [
  {
    label: "home",
    href: "/",
    newTab: false,
  },
  {
    label: "about",
    href: "/about",
    newTab: false,
  },
  {
    label: "writing",
    href: "/writing",
    newTab: false,
  },
  {
    label: "photos",
    href: "/photos",
    newTab: false,
  },
  twinsies,
]
