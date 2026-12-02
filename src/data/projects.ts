// =========================================================
// PROJECTS
// To add a project: copy one { ... } block, paste it in the list,
// and change the details. A new page is created automatically
// at /projects/<slug>.
//
// liveUrl  → shows a live preview of the site inside the page (iframe)
// repoUrl  → the "View code" button
// image    → cover picture (put it in public/images/projects/)
// =========================================================

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: "Web" | "IoT & Hardware" | "Mobile & AI";
  status: "Live" | "Completed" | "In progress";
  year: string;
  role: string;
  image: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  stack: string[];
  overview: string[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "wattwork",
    title: "WattWork",
    tagline: "A training hub that turns engineering students into hands-on power engineers.",
    category: "Web",
    status: "Live",
    year: "2026",
    role: "Co-founder & web developer",
    image: "/images/projects/wattwork.jpg",
    liveUrl: "https://watt-work-page.vercel.app",
    repoUrl: "https://github.com/Mayorbest",
    featured: true,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    overview: [
      "Nigerian universities produce engineers who are strong on theory but often weak in practice. WattWork closes that gap by training undergraduates in electrical installation, maintenance and solar systems with real tools.",
      "I co-founded the initiative and built its website, which explains the programme, the curriculum and how students and sponsors can get involved.",
      "What makes WattWork different is sustainability: students learn by building useful things, including inverters made from scrap electronics.",
    ],
    highlights: [
      "Approved by SEES, UNILAG's Electrical & Electronics Engineering students' society",
      "Working with IEEE PES UNILAG and certified tutors",
      "Cohort plan of 100 students across electrical installation and solar tracks",
    ],
  },
  {
    slug: "orderwatch",
    title: "OrderWatch",
    tagline: "RFID tap-and-pay for public transport, from the card reader to the dashboard.",
    category: "IoT & Hardware",
    status: "Completed",
    year: "2026",
    role: "Hardware & full-stack developer",
    image: "/images/projects/orderwatch.jpg",
    repoUrl: "https://github.com/Mayorbest",
    featured: true,
    stack: ["ESP32", "MFRC522 RFID", "TypeScript", "Express", "Next.js", "Nomba API", "Render"],
    overview: [
      "Paying for transport with cash is slow and hard to track. OrderWatch (also branded OrderTransit) lets passengers tap an RFID card to pay their fare.",
      "An ESP32 with an MFRC522 reader sends each tap to a TypeScript/Express backend, which processes the payment through the Nomba API. A Next.js frontend gives operators and admins their own dashboards.",
    ],
    highlights: [
      "Built for the Nomba Hackathon",
      "Role-based dashboards for different users",
      "Firmware set up with PlatformIO for clean, repeatable builds",
    ],
  },
  {
    slug: "voltcred",
    title: "VoltCred",
    tagline: "Using real energy data to help small businesses earn trust for microloans.",
    category: "IoT & Hardware",
    status: "Completed",
    year: "2026",
    role: "IoT & backend developer",
    image: "/images/projects/voltcred.jpg",
    repoUrl: "https://github.com/Mayorbest",
    featured: true,
    stack: ["ESP32 / Arduino", "PZEM-004T", "Firebase", "Squad Payout API", "Python"],
    overview: [
      "Many small businesses can't get loans because they have no credit history. VoltCred measures a business's real electricity use with a PZEM-004T energy sensor and turns it into a trust score lenders can rely on.",
      "Readings are streamed to Firebase, checked by an anomaly-detection engine, and payouts are handled through the Squad Payout API.",
    ],
    highlights: [
      "Built for Squad Hackathon 3.0",
      "Upgraded the scoring from simple rules to ensemble anomaly detection",
      "Live energy readings from real hardware",
    ],
  },
  {
    slug: "naira-assist",
    title: "Offline Assistant for Blind Users",
    tagline: "An Android app that reads naira notes and bank alerts aloud, with no internet needed.",
    category: "Mobile & AI",
    status: "In progress",
    year: "2026",
    role: "Lead developer",
    image: "/images/projects/naira-assist.jpg",
    repoUrl: "https://github.com/Mayorbest",
    stack: ["TypeScript", "Python", "On-device AI", "Android"],
    overview: [
      "Blind and visually impaired people in Nigeria often rely on others to count money or confirm a transfer. This app works fully offline on low-cost Android phones.",
      "It reads naira notes and keeps a running total, reads POS receipts and checks bank SMS alerts, and speaks in Pidgin, Yoruba, Hausa and Igbo.",
    ],
    highlights: [
      "Designed for cheap phones and no data connection",
      "Recorded voices in four Nigerian languages",
      "Hackathon build: December 2026 to January 2027",
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
