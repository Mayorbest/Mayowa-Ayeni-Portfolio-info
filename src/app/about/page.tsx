import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, GraduationCap, Lightbulb, Sun, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Button, Chip, Container, PageHeader, SectionHeading } from "@/components/ui";
import { education, fellowships } from "@/data/experience";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

const values = [
  {
    icon: Sun,
    title: "Energy for everyone",
    text: "Nigeria's grid has collapsed many times. I want to help build power that people can actually rely on.",
  },
  {
    icon: Lightbulb,
    title: "Learn by building",
    text: "I understand things best when I build them, whether that's a solar system, a circuit or a web app.",
  },
  {
    icon: Users,
    title: "Lift others up",
    text: "Through WattWork, I share the practical skills I learned so other students can grow faster.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About me"
        title="Engineer by training, builder by nature."
        description="A little about who I am, where I started, and what I'm working towards."
      />

      {/* Story */}
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <Reveal>
            <div className="relative mx-auto max-w-sm lg:sticky lg:top-24">
              <div className="rounded-[2rem] bg-gradient-to-br from-primary via-regal to-gold p-[3px]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-3px)] bg-surface">
                  <Image src={site.profileImage} alt={site.name} fill sizes="(max-width: 1024px) 80vw, 380px" className="object-cover" />
                </div>
              </div>
              <div className="mt-5 text-center">
                <p className="font-display text-2xl font-bold">{site.name}</p>
                <p className="text-sm text-muted">{site.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              <p>
                <span className="font-semibold text-ink">I&apos;m Mayowa</span>, an Electrical &amp; Electronics
                Engineering student at the University of Lagos and a junior full-stack developer in training at NitHub.
              </p>
              <p>
                I once planned to study medicine. But I kept coming back to technology and invention. Reading about{" "}
                <span className="text-ink">Michael Faraday</span>, a man who changed the world with electricity, made
                the choice clear. I chose engineering because I want to help solve Nigeria&apos;s energy problem.
              </p>
              <p>
                My practical journey started early. I trained in electrical installation with my father on real
                buildings and earned my <span className="text-gold">electrical installation certificate in 2021</span>,
                before I ever sat in a university lecture. Later, during my SIWES at a solar company, I mounted panels,
                wired them in series and parallel, installed earthing and tested full systems.
              </p>
              <p>
                Alongside the hands-on work, I write code. I build web apps in TypeScript, React and Next.js, and I
                connect hardware like the ESP32 to the cloud. Projects like{" "}
                <span className="text-ink">OrderWatch</span> and <span className="text-ink">VoltCred</span> are where
                both sides of my skills meet.
              </p>
              <p>
                Today I&apos;m also co-founding <span className="text-ink">WattWork</span>, an initiative that trains
                engineering students in the practical skills I wish every student had.
              </p>
              <div className="flex flex-wrap gap-3 pt-3">
                <Button href="/experience">
                  My experience <ArrowRight size={16} />
                </Button>
                <Button href="/contact" variant="outline">
                  Contact me
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Values */}
      <section className="border-y border-line bg-surface/40 py-20">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="What drives me" title="Why I do this" />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-line bg-surface p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/15 text-gold">
                    <v.icon size={24} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Education & fellowships */}
      <section className="py-20">
        <Container className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-surface p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-electric">
                  <GraduationCap size={22} />
                </span>
                <p className="font-mono text-xs uppercase tracking-widest text-gold">Education</p>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{education.degree}</h3>
              <p className="mt-1 text-muted">{education.school}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Chip tone="electric">{education.level}</Chip>
                <Chip>{education.period}</Chip>
                {education.cgpa && <Chip tone="gold">CGPA {education.cgpa}</Chip>}
              </div>
              <p className="mt-6 text-sm font-semibold">Relevant courses</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {education.courses.map((c) => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-2xl border border-line bg-surface p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-gold">Fellowships</p>
              <div className="mt-5 space-y-6">
                {fellowships.map((f) => (
                  <div key={f.name} className="border-l-2 border-regal pl-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{f.name}</h3>
                      <Chip tone="gold">{f.year}</Chip>
                    </div>
                    <p className="text-sm text-electric">{f.organisation}</p>
                    <p className="mt-1 text-sm text-muted">{f.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
