// =========================================================
// EXPERIENCE, EDUCATION & SKILLS
// To add an experience: copy one { ... } block and edit it.
// =========================================================

export type Experience = {
  title: string;
  organisation: string;
  location?: string;
  period: string;
  type: "Industrial" | "Tech" | "Leadership" | "Electrical";
  summary: string;
  responsibilities: string[];
  learned?: string[];
};

export const experiences: Experience[] = [
  {
    title: "Solar Installation Intern (SIWES)",
    organisation: "Tim Dot Com Solar Company Nig. Ltd",
    location: "Hilltop Estate, Aboru, Lagos",
    period: "Aug 2026 – Oct 2026",
    type: "Industrial",
    summary:
      "A nine-week industrial training placement on solar PV installation and inverter systems, working on real client sites.",
    responsibilities: [
      "Mounted solar panels and wired them in series and parallel to reach the voltage and current each system needed",
      "Measured open-circuit voltage (Voc) and current to confirm panels and strings were performing correctly",
      "Installed earthing to protect equipment and people",
      "Tested completed systems before handing them over to clients",
      "Observed inverter-to-inverter and battery-to-inverter communication setups",
    ],
    learned: [
      "How Applied Electricity theory (GET 201, EEE 202) works on a real site",
      "Site safety and working to a professional standard",
    ],
  },
  {
    title: "Junior Full-Stack Developer (Trainee)",
    organisation: "NitHub, University of Lagos",
    location: "Lagos",
    period: "2026 – Present",
    type: "Tech",
    summary:
      "Training as a full-stack developer, building complete web applications from the database to the user interface.",
    responsibilities: [
      "Build frontends with React, Next.js and TypeScript",
      "Build REST APIs with Node.js and Express",
      "Work with databases through Prisma and Firebase",
      "Deploy projects to Vercel and Render",
    ],
  },
  {
    title: "Co-founder",
    organisation: "WattWork",
    location: "UNILAG",
    period: "2026 – Present",
    type: "Leadership",
    summary:
      "Co-founded a training initiative that teaches engineering students practical electrical and solar skills, and connects them to companies looking for skilled interns.",
    responsibilities: [
      "Designed the curriculum: electrical installation, maintenance and repair, and solar installation",
      "Secured approval from SEES and a partnership with IEEE PES UNILAG",
      "Pitched to sponsors and wrote the sponsorship plan and bill of materials",
      "Built the WattWork website",
    ],
  },
  {
    title: "Hackathon Builder",
    organisation: "Nomba Hackathon · Squad Hackathon 3.0",
    period: "2026",
    type: "Tech",
    summary:
      "Built working hardware and software products under tight deadlines: OrderWatch (RFID transit payments) and VoltCred (energy-based credit scoring).",
    responsibilities: [
      "Wrote ESP32 firmware for RFID readers and energy sensors",
      "Connected hardware to cloud backends and payment APIs",
      "Fixed deployment and Git workflow issues to ship on time",
    ],
  },
  {
    title: "Freelance Web Developer",
    organisation: "Independent",
    period: "Ongoing", // 👉 add the real dates
    type: "Tech",
    summary: "Built and improved websites for clients.",
    responsibilities: [
      "Added a pop-up announcement feature to a school website (Kings & Queenies Zenith Schools)",
      "Co-built a portfolio site for two creatives",
    ],
  },
  {
    title: "Electrical Installation Apprentice",
    organisation: "Hands-on training with my father",
    location: "Lagos",
    period: "2021 – Present",
    type: "Electrical",
    summary:
      "Learned electrical installation the practical way, on real buildings, and earned my electrical installation certificate in 2021.",
    responsibilities: [
      "Wired residential buildings: sockets, switches and lighting points",
      "Ran cables through conduit and trunking",
      "Installed distribution boards and circuit breakers",
      "Tested circuits and fixed faults safely",
    ],
  },
];

export const education = {
  degree: "B.Sc. Electrical & Electronics Engineering",
  school: "University of Lagos (UNILAG)",
  level: "300 Level",
  period: "2024 – Present",
  // Delete this line if you'd rather not show your CGPA
  cgpa: "4.11 / 5.00",
  courses: ["Applied Electricity I & II", "Circuit Theory", "Electronics", "Engineering Mathematics"],
};

export const fellowships = [
  {
    name: "Millennium Fellowship",
    organisation: "Millennium Campus Network (MCN)",
    year: "2026",
    note: "Leadership, networking and work towards the UN Sustainable Development Goals.",
  },
  {
    name: "Aspire Fellowship",
    organisation: "Aspire",
    year: "2026",
    note: "A leadership and professional development fellowship.",
  },
];

export type SkillGroup = {
  title: string;
  icon: "zap" | "cpu" | "code" | "wrench";
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Electrical & Power",
    icon: "zap",
    description:
      "I can wire a building, design and install a solar system, and test it safely. This is where my hands-on work started.",
    skills: [
      "Electrical installation",
      "Solar PV installation",
      "Series & parallel wiring",
      "Earthing",
      "Inverter & battery systems",
      "Testing & fault finding",
    ],
  },
  {
    title: "Embedded Systems & IoT",
    icon: "cpu",
    description:
      "I connect hardware to the internet, from reading sensors and RFID cards to sending live data to the cloud.",
    skills: ["ESP32", "Arduino", "PWM controllers", "RFID (MFRC522)", "PZEM-004T energy sensor", "PlatformIO", "Wokwi"],
  },
  {
    title: "Software Development",
    icon: "code",
    description:
      "I build full web applications in TypeScript, from the interface people use to the API and database behind it.",
    skills: ["TypeScript", "JavaScript", "React", "Next.js", "Vue.js", "Node.js & Express", "Prisma", "Firebase", "Python", "REST APIs"],
  },
  {
    title: "Tools",
    icon: "wrench",
    description: "The tools I use every day to build, test and ship.",
    skills: ["Git & GitHub", "VS Code", "Vercel", "Render", "Tailwind CSS", "draw.io", "Multimeter & clamp meter"],
  },
];
