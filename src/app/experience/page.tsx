import type { Metadata } from "next";
import { Briefcase, CheckCircle2, Code, Cpu, MapPin, Wrench, Zap } from "lucide-react";
import clsx from "clsx";
import Reveal from "@/components/Reveal";
import { Chip, Container, PageHeader, SectionHeading } from "@/components/ui";
import { experiences, skillGroups } from "@/data/experience";

export const metadata: Metadata = { title: "Experience & Skills" };

const skillIcons = { zap: Zap, cpu: Cpu, code: Code, wrench: Wrench };

const typeColor = {
  Industrial: "bg-gold text-black",
  Tech: "bg-primary text-white",
  Leadership: "bg-regal text-white",
  Electrical: "bg-electric text-black",
} as const;

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience & skills"
        title="What I've done, and what I can do."
        description="From solar rooftops to software, here is the work behind my skills and what I learned from each role."
      />

      {/* Timeline */}
      <section className="py-20">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Experience" title="My journey so far" />
          </Reveal>

          <ol className="relative space-y-10 border-l-2 border-line pl-6 sm:pl-10">
            {experiences.map((exp, i) => (
              <li key={exp.title + exp.organisation} className="relative">
                <span className="absolute -left-[33px] top-6 grid h-5 w-5 place-items-center rounded-full border-4 border-page bg-electric sm:-left-[49px]" />
                <Reveal delay={i * 40}>
                  <article className="rounded-2xl border border-line bg-surface p-6 transition hover:border-electric/50 sm:p-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={clsx("rounded-full px-3 py-1 text-xs font-semibold", typeColor[exp.type])}>
                        {exp.type}
                      </span>
                      <span className="font-mono text-xs text-muted">{exp.period}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold">{exp.title}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span className="inline-flex items-center gap-1.5 text-electric">
                        <Briefcase size={14} /> {exp.organisation}
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5 text-muted">
                          <MapPin size={14} /> {exp.location}
                        </span>
                      )}
                    </p>
                    <p className="mt-4 text-muted">{exp.summary}</p>

                    <div className={clsx("mt-5 grid gap-6", exp.learned && "md:grid-cols-[1.6fr_1fr]")}>
                      <div>
                        <p className="text-sm font-semibold">What I did</p>
                        <ul className="mt-3 space-y-2">
                          {exp.responsibilities.map((r) => (
                            <li key={r} className="flex gap-2.5 text-sm text-muted">
                              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-electric" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {exp.learned && (
                        <div className="rounded-xl border border-gold/30 bg-gold/5 p-4">
                          <p className="text-sm font-semibold text-gold">What I learned</p>
                          <ul className="mt-3 space-y-2">
                            {exp.learned.map((l) => (
                              <li key={l} className="text-sm text-muted">
                                • {l}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Skills */}
      <section className="border-t border-line bg-surface/40 py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Skills"
              title="My toolbox"
              description="I'm comfortable on a rooftop with a multimeter and in VS Code with TypeScript. Here's what I work with."
            />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((g, i) => {
              const Icon = skillIcons[g.icon];
              return (
                <Reveal key={g.title} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-electric">
                        <Icon size={24} />
                      </span>
                      <h3 className="text-xl font-semibold">{g.title}</h3>
                    </div>
                    <p className="mt-4 text-sm text-muted">{g.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {g.skills.map((s) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
