import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { navLinks, site } from "@/data/site";

// 👉 Update the year here each January
const YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">
            <span className="text-gradient-royal">{site.shortName}</span>
            <span className="text-gold">.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">{site.tagline}</p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-gold">Pages</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted transition hover:text-electric">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-gold">Connect</p>
          <div className="mt-4 flex gap-3">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition hover:border-electric hover:text-electric">
              <GithubIcon />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition hover:border-electric hover:text-electric">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition hover:border-electric hover:text-electric">
              <Mail size={18} />
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">{site.location}</p>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-center text-xs text-muted sm:px-6">
          © {YEAR} {site.name}. Built with Next.js &amp; TypeScript.
        </p>
      </div>
    </footer>
  );
}
