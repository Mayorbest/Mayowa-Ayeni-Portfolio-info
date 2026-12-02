// =========================================================
// FIELD WORK PHOTOS & VIDEOS + CERTIFICATIONS
//
// PHOTOS: put the file in public/images/fieldwork/ then add a line
// below. Compress photos first (squoosh.app) — under 500 KB each.
//
// VIDEOS: upload to YouTube (unlisted is fine) and copy the ID from
// the link. Example: https://youtu.be/AbC123xYz  →  youtubeId: "AbC123xYz"
// Or put a small .mp4 (under 10 MB) in public/videos/ and use `file`.
// =========================================================

export type FieldPhoto = {
  src: string;
  caption: string;
  category: "Solar" | "Electrical";
  location?: string;
  date?: string;
};

export type FieldVideo = {
  title: string;
  category: "Solar" | "Electrical";
  youtubeId?: string; // use this for YouTube videos
  file?: string; // or this for a video in public/videos/
  poster?: string; // picture shown before the video plays (for `file` videos)
};

export const fieldPhotos: FieldPhoto[] = [
  {
    src: "/images/fieldwork/solar-1.jpg",
    caption: "Mounting solar panels on a rooftop installation",
    category: "Solar",
    location: "Aboru, Lagos",
    date: "Sep 2026",
  },
  {
    src: "/images/fieldwork/solar-2.jpg",
    caption: "Wiring panels in series and parallel",
    category: "Solar",
    location: "Aboru, Lagos",
    date: "Sep 2026",
  },
  {
    src: "/images/fieldwork/solar-3.jpg",
    caption: "Measuring Voc and current before connecting the inverter",
    category: "Solar",
    location: "Lagos",
    date: "Oct 2026",
  },
  {
    src: "/images/fieldwork/solar-4.jpg",
    caption: "Inverter and battery bank after installation",
    category: "Solar",
    location: "Lagos",
    date: "Oct 2026",
  },
  {
    src: "/images/fieldwork/electrical-1.jpg",
    caption: "Installing a distribution board and breakers",
    category: "Electrical",
    location: "Lagos",
  },
  {
    src: "/images/fieldwork/electrical-2.jpg",
    caption: "Conduit wiring for sockets and switches",
    category: "Electrical",
    location: "Lagos",
  },
];

export const fieldVideos: FieldVideo[] = [
  // 👉 Remove the // at the start of these lines and add your own video
  // { title: "Solar installation walkthrough", category: "Solar", youtubeId: "YOUR_VIDEO_ID" },
  // { title: "Wiring a distribution board", category: "Electrical", file: "/videos/db-wiring.mp4", poster: "/images/fieldwork/electrical-1.jpg" },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  summary: string;
  achievements: string[];
  skills: string[];
  credentialUrl?: string;
};

export const certifications: Certification[] = [
  {
    title: "Electrical Installation Certificate",
    issuer: "Practical training with my father", // 👉 change to the body that issued it
    date: "2021",
    image: "/images/certifications/electrical-installation-2021.jpg",
    summary:
      "My first professional qualification. I trained on real buildings before I ever entered a university lecture room, and this certificate confirmed I could do the work safely and properly.",
    achievements: [
      "Can wire a residential building from the distribution board to every socket, switch and light",
      "Learned to read wiring diagrams and plan cable routes",
      "Trained to follow safety rules and test every circuit before it goes live",
      "Gave me the practical base I now teach other students through WattWork",
    ],
    skills: ["Wiring", "Distribution boards", "Conduit & trunking", "Testing", "Safety"],
  },
  {
    title: "Millennium Fellowship",
    issuer: "Millennium Campus Network (MCN)",
    date: "2026",
    image: "/images/certifications/millennium-fellowship-2026.jpg",
    summary:
      "A global leadership programme for students working on the UN Sustainable Development Goals.",
    achievements: [
      "Built skills in leadership, goal-setting and teamwork with fellows from other schools",
      "Collaborated on a fellow's community project focused on sustainability",
      "Grew my network of student leaders working on real problems",
    ],
    skills: ["Leadership", "Project collaboration", "Sustainability (SDGs)"],
  },
];
