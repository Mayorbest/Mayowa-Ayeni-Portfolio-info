// =========================================================
// YOUR PERSONAL DETAILS
// Edit these once and they update everywhere on the site.
// =========================================================

export const site = {
  name: "Mayowa Boluwatife Ayeni",
  shortName: "Mayowa Ayeni",
  initials: "MA",
  role: "Electrical & Electronics Engineering Student · Full-Stack Developer",
  tagline:
    "I wire homes, install solar systems and build software, all to help solve Nigeria's energy problem.",
  location: "Lagos, Nigeria",
  school: "University of Lagos (UNILAG)",

  // 👉 Replace with your real details
  email: "your-email@example.com",
  github: "https://github.com/Mayorbest",
  githubUsername: "Mayorbest",
  linkedin: "https://www.linkedin.com/in/your-handle",

  // Your photo for the home and about pages (replace the file, keep the name)
  profileImage: "/images/profile/mayowa.png",

  // Optional: put your CV at public/cv.pdf and set this to "/cv.pdf"
  cvUrl: "",

  // Optional: create a free form at https://formspree.io and paste the form ID here
  // (e.g. "xyzabcd"). If left empty, the contact form opens the visitor's email app.
  formspreeId: "",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/field-work", label: "Field Work" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
] as const;
