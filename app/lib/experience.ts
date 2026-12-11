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
    blurb: "Software engineering lead for the defence and agriculture domains, taking projects from zero to one. I architect a multi-site counter-UAS command-and-control platform that fuses radar, RF, acoustic, and EO/IR sensor data into a single real-time picture. I also own the infrastructure and agentic tooling behind it.",
    logo: "/logos/area-xo.png",
  },
  {
    company: "Bank of Canada",
    title: "Senior Software Engineer",
    duration: "January 2025 - July 2026",
    blurb: "Led development of a React, TypeScript, and FastAPI platform for real-time analysis, monitoring, and collaboration on Canadian economic indicators. Introduced Figma-driven design workflows and automated testing to raise release quality. Mentored junior developers and interns through code review and pairing.",
    logo: "/logos/bank-of-canada.svg",
  },
  {
    company: "SAP",
    title: "Software Engineer",
    duration: "March 2020 - September 2024",
    blurb: "Built SAP Usage Explorer, a new internal Django and React product sponsored by SAP's Chief Design Officer, and migrated seven applications from on-premise to cloud-native Java, React, and TypeScript systems. Established the Partner Engineering \"golden path\" for infrastructure, monitoring, and coding standards. Grew from individual contributor to technical lead, running intern hiring and mentoring.",
    logo: "/logos/sap.svg",
  },
  {
    company: "MDA Space",
    title: "Software Engineer",
    duration: "September 2019 - March 2020",
    blurb: "Built the aeronautical charting and encoding frontend in React and TypeScript. Raised automated test coverage from 0% to 70% with end-to-end UI tests.",
    logo: "/logos/mda-space.svg",
  },
]
