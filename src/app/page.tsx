import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Code, Cpu, Mail, Zap } from "lucide-react";
import CircuitBackground from "@/components/CircuitBackground";
import ProjectCard from "@/components/ProjectCard";
import ProjectPreview from "@/components/ProjectPreview";
import Reveal from "@/components/Reveal";
import { GithubIcon } from "@/components/icons";
import { Button, Chip, Container, SectionHeading } from "@/components/ui";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { certifications, fieldPhotos } from "@/data/media";

const stats = [
  { value: "2021", label: "Certified in electrical installation" },
  { value: "9 wks", label: "Solar industrial training (SIWES)" },
  { value: "4+", label: "Hardware & software projects" },
  { value: "2", label: "Hackathons built for" },
];

const services = [
  {
    icon: Zap,
    title: "Power & Solar",
    text: "Electrical installation, solar PV setup, earthing and testing, done safely and to standard.",
  },
  {
    icon: Cpu,
    title: "Embedded & IoT",
    text: "ESP32 and Arduino systems that read sensors and RFID cards and send live data to the cloud.",
  },
  {
    icon: Code,
    title: "Full-Stack Web",
    text: "Fast, responsive web apps in TypeScript, React and Next.js, with Node.js APIs behind them.",
  },
];

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const livePreview = projects.find((p) => p.liveUrl);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative isolate overflow-hidden">
        <CircuitBackground />
        <Container className="relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 font-mono text-xs text-electric backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Open to internships &amp; collaborations
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
              Hi, I&apos;m <br />
              <span className="text-gradient-royal">{site.shortName}</span>
              <span className="text-gold">.</span>
            </h1>
            <p className="mt-4 font-mono text-sm text-muted sm:text-base">{site.role}</p>
            <p className="mt-6 max-w-xl text-lg text-muted">{site.tagline}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/projects">
                View my projects <ArrowRight size={16} />
              </Button>
              <Button href="/contact" variant="outline">
                <Mail size={16} /> Contact me
              </Button>
              <Button href={site.github} variant="gold" external>
                <GithubIcon size={16} /> GitHub
              </Button>
            </div>
          </div>

          {/* Profile photo */}
          <div className="relative order-first mx-auto w-full max-w-[16rem] sm:max-w-xs lg:order-none lg:max-w-sm">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary via-regal to-gold opacity-40 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-[2rem] bg-gradient-to-br from-primary via-regal to-gold p-[3px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-3px)] bg-surface">
                <Image src={site.profileImage} alt={site.name} fill priority sizes="(max-width: 1024px) 80vw, 400px" className="object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-xl border border-line bg-surface/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-8">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold/15 text-gold">
                <Award size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold">Certified Installer</p>
                <p className="text-xs text-muted">Electrical · since 2021</p>
              </div>
            </div>
            <div className="absolute -right-3 top-6 rounded-xl border border-line bg-surface/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
              <p className="font-mono text-xs text-electric">EEE @ UNILAG</p>
            </div>
          </div>
        </Container>

        {/* Stats */}
        <Container className="relative pb-16">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-surface/90 p-5 backdrop-blur sm:p-6">
                <p className="font-display text-3xl font-bold text-gold sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= WHAT I DO ================= */}
      <section className="py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What I do"
              title="Where power meets code"
              description="I work across the full chain: wiring and solar on site, the electronics that measure it, and the software that makes sense of it."
            />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-electric/60">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-electric">
                    <s.icon size={24} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= LIVE PREVIEW ================= */}
      {livePreview && (
        <section className="border-y border-line bg-surface/40 py-20">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHeading
                  eyebrow="Live preview"
                  title={livePreview.title}
                  description={`${livePreview.tagline} Scroll and click inside the frame below; it's the real site.`}
                />
                <Button href={`/projects/${livePreview.slug}`} variant="outline" className="mb-10">
                  Project details <ArrowRight size={16} />
                </Button>
              </div>
              <ProjectPreview url={livePreview.liveUrl} title={livePreview.title} fallbackImage={livePreview.image} compact />
            </Reveal>
          </Container>
        </section>
      )}

      {/* ================= FEATURED PROJECTS ================= */}
      <section className="py-20">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow="Featured work" title="Projects I've built" />
              <Link href="/projects" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-electric hover:underline">
                See all projects <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= FIELD WORK STRIP ================= */}
      <section className="border-y border-line bg-surface/40 py-20">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="On site"
                title="Electrical & solar field work"
                description="Real installations I've worked on, from rooftop panels to distribution boards."
              />
              <Link href="/field-work" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-electric hover:underline">
                View gallery <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[190px] md:grid-cols-4">
            {fieldPhotos.slice(0, 5).map((photo, i) => (
              <Reveal key={photo.src} delay={i * 80} className={i === 0 ? "col-span-2 row-span-2 h-full" : "h-full"}>
                <Link href="/field-work" className="group relative block h-full overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white sm:text-sm">{photo.caption}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= CERTIFICATIONS ================= */}
      <section className="py-20">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Recognition" title="Certifications & fellowships" />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 100}>
                <Link
                  href="/certifications"
                  className="group flex h-full gap-5 rounded-2xl border border-gold/30 bg-surface p-5 transition hover:border-gold hover:glow-gold"
                >
                  <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg border border-line">
                    <Image src={c.image} alt={c.title} fill sizes="128px" className="object-cover" />
                  </div>
                  <div>
                    <Chip tone="gold">{c.date}</Chip>
                    <h3 className="mt-2 font-semibold">{c.title}</h3>
                    <p className="text-sm text-muted">{c.issuer}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="pb-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-regal px-6 py-14 text-center text-white sm:px-12">
              <div className="bg-circuit absolute inset-0 opacity-40" aria-hidden="true" />
              <div className="relative">
                <h2 className="font-display text-3xl font-bold sm:text-4xl">Let&apos;s build something that matters.</h2>
                <p className="mx-auto mt-3 max-w-xl text-white/85">
                  Internships, solar or electrical jobs, web projects or collaborations: I&apos;d love to hear from you.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-white/90">
                    <Mail size={16} /> Get in touch
                  </Link>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                    <GithubIcon size={16} /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
