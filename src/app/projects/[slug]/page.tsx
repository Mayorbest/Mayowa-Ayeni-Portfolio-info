import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import ProjectPreview from "@/components/ProjectPreview";
import Reveal from "@/components/Reveal";
import { GithubIcon } from "@/components/icons";
import { Button, Chip, Container } from "@/components/ui";
import { getProject, projects } from "@/data/projects";

// Builds one page per project at build time
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.tagline } : { title: "Project not found" };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-circuit absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-regal/20 blur-3xl" aria-hidden="true" />
        <Container className="relative py-12 md:py-16">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-electric">
            <ArrowLeft size={16} /> All projects
          </Link>
          <p className="mt-6 font-mono text-sm text-electric">
            {project.category} · {project.year}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl md:text-6xl">
            <span className="text-gradient-royal">{project.title}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{project.tagline}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button href={project.liveUrl} external>
                <ExternalLink size={16} /> Open live site
              </Button>
            )}
            {project.repoUrl && (
              <Button href={project.repoUrl} variant="outline" external>
                <GithubIcon size={16} /> View code
              </Button>
            )}
          </div>
        </Container>
      </section>

      {/* Live preview */}
      <section className="py-12 md:py-16">
        <Container>
          <Reveal>
            <ProjectPreview url={project.liveUrl} title={project.title} fallbackImage={project.image} />
            {project.liveUrl && (
              <p className="mt-3 text-center text-xs text-muted">
                This is the real, live site. Use the buttons at the top right of the frame to switch between desktop,
                tablet and phone views.
              </p>
            )}
          </Reveal>
        </Container>
      </section>

      {/* Details */}
      <section className="pb-20">
        <Container className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <h2 className="font-display text-3xl font-bold">Overview</h2>
            <div className="mt-5 space-y-4 text-muted">
              {project.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <h2 className="mt-10 font-display text-2xl font-bold">Highlights</h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-muted">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <aside className="space-y-6 rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-24">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-gold">My role</p>
                <p className="mt-2">{project.role}</p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-gold">Status</p>
                <p className="mt-2">{project.status}</p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-gold">Built with</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <Chip key={s} tone="electric">
                      {s}
                    </Chip>
                  ))}
                </div>
              </div>
            </aside>
          </Reveal>
        </Container>
      </section>

      {/* Next project */}
      {next.slug !== project.slug && (
        <section className="border-t border-line">
          <Container>
            <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-4 py-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted">Next project</p>
                <p className="mt-1 font-display text-2xl font-bold transition group-hover:text-electric sm:text-3xl">{next.title}</p>
              </div>
              <ArrowRight className="shrink-0 text-electric transition group-hover:translate-x-2" size={28} />
            </Link>
          </Container>
        </section>
      )}
    </>
  );
}
