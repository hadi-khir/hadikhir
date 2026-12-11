export type Position = {
  company: string;
  title: string;
  duration: string;
  blurb: string;
  logo?: string;
}

export const experience: Position[] = [
  {
    company: "Area X.O",
    title: "Senior Software Engineer",
    duration: "July 2026 - Present",
    blurb: "At Area X.O I lead software engineering across the defence and agriculture domains, which mostly means taking projects from zero to one. Right now I'm architecting a multi-site counter-UAS command-and-control platform that pulls radar, RF, acoustic, and EO/IR sensor data into one real-time picture. I also own the infrastructure and agentic tooling behind it.",
    logo: "/logos/area-xo.png",
  },
  {
    company: "Bank of Canada",
    title: "Senior Software Engineer",
    duration: "January 2025 - July 2026",
    blurb: "At the Bank of Canada I led development of a web platform, built with React, TypeScript, and FastAPI, for analyzing, monitoring, and collaborating on Canadian economic indicators in real time. I introduced Figma-driven design workflows and automated testing to raise the quality of our releases, and I spent a lot of time mentoring junior developers and interns through code review and pairing.",
    logo: "/logos/bank-of-canada.svg",
  },
  {
    company: "SAP",
    title: "Software Engineer",
    duration: "March 2020 - September 2024",
    blurb: "At SAP I was on the Partner Engineering team, and I grew from an individual contributor into a technical lead. I built SAP Usage Explorer, a new internal Django and React product sponsored by SAP's Chief Design Officer, and migrated seven applications from on-premise to cloud-native Java, React, and TypeScript. I also established the team's \"golden path\" for infrastructure, monitoring, and coding standards, and ran intern hiring and mentoring.",
    logo: "/logos/sap.svg",
  },
  {
    company: "MDA Space",
    title: "Software Engineer",
    duration: "September 2019 - March 2020",
    blurb: "At MDA Space I built the frontend for aeronautical charting and encoding in React and TypeScript. I also took our automated test coverage from 0% to 70% with end-to-end UI tests.",
    logo: "/logos/mda-space.svg",
  },
]
