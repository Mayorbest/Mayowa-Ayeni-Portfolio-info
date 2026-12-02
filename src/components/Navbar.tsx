"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Award, Briefcase, FolderOpen, House, Mail, Menu, User, X, Zap } from "lucide-react";
import clsx from "clsx";
import ThemeToggle from "@/components/ThemeToggle";
import { GithubIcon } from "@/components/icons";
import { navLinks, site } from "@/data/site";

const linkIcons = {
  "/": House,
  "/about": User,
  "/experience": Briefcase,
  "/projects": FolderOpen,
  "/field-work": Zap,
  "/certifications": Award,
  "/contact": Mail,
} as const;

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Shadow under the navbar once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: lock page scroll, close on Esc, close if screen gets wide
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <header
        className={clsx(
          "sticky top-0 z-40 border-b backdrop-blur-md transition-all",
          scrolled ? "border-line bg-page/85 shadow-lg shadow-black/10" : "border-transparent bg-page/60"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
          <Link href="/" className="font-display text-2xl font-bold" aria-label="Home">
            <span className="text-gradient-royal">{site.initials}</span>
            <span className="text-gold">.</span>
          </Link>

          {/* Desktop */}
          <div className="hidden items-center gap-7 lg:flex">
            <ul className="flex gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={clsx(
                      "relative py-1 text-sm font-medium transition-colors hover:text-electric",
                      isActive(link.href) ? "text-electric" : "text-muted"
                    )}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded bg-electric" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-white transition hover:glow-electric"
              >
                <GithubIcon size={16} />
                GitHub
              </a>
            </div>
          </div>

          {/* Mobile / tablet */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-white"
            >
              <GithubIcon size={18} />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink"
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </header>

      {/* ===== Mobile slide-in menu (sidebar style) ===== */}
      <div className={clsx("fixed inset-0 z-50 lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")}>
        {/* Dark overlay — tap it to close */}
        <div
          onClick={() => setOpen(false)}
          className={clsx(
            "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Sidebar panel */}
        <aside
          id="mobile-menu"
          aria-label="Main menu"
          inert={!open}
          className={clsx(
            "absolute inset-y-0 left-0 flex w-[82%] max-w-xs flex-col border-r border-line bg-surface shadow-2xl transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* Profile header */}
          <div className="relative overflow-hidden bg-gradient-to-br from-primary to-regal px-5 pb-5 pt-4 text-white">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-bold">
                {site.initials}
                <span className="text-gold">.</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center rounded-lg bg-white/15 transition hover:bg-white/25"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Image
                src={site.profileImage}
                alt={site.shortName}
                width={52}
                height={52}
                className="h-13 w-13 rounded-full border-2 border-gold object-cover"
              />
              <div>
                <p className="font-semibold leading-tight">{site.shortName}</p>
                <p className="text-xs text-white/80">EEE · UNILAG</p>
              </div>
            </div>
          </div>

          {/* Links */}
          <ul className="flex-1 overflow-y-auto py-3">
            {navLinks.map((link, i) => {
              const Icon = linkIcons[link.href];
              const active = isActive(link.href);
              return (
                <li key={link.href} className={open ? "drawer-link" : ""} style={{ animationDelay: `${60 + i * 45}ms` }}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={clsx(
                      "flex items-center gap-3 border-l-4 px-5 py-3 font-medium transition-colors",
                      active
                        ? "border-electric bg-primary/10 text-electric"
                        : "border-transparent text-muted hover:bg-surface-2 hover:text-ink"
                    )}
                  >
                    <Icon size={18} />
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Bottom actions */}
          <div className="flex items-center gap-3 border-t border-line p-4">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-white"
            >
              <GithubIcon size={16} />
              View my GitHub
            </a>
            <ThemeToggle />
          </div>
        </aside>
      </div>
    </>
  );
}
