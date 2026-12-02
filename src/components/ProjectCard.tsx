import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import type { Project } from "@/data/projects";
import { Chip } from "@/components/ui";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-electric/60 hover:glow-electric"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          className={clsx(
            "absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur",
            project.status === "Live" && "bg-emerald-500/90 text-white",
            project.status === "Completed" && "bg-primary/90 text-white",
            project.status === "In progress" && "bg-gold/90 text-black"
          )}
        >
          {project.status === "Live" ? "● Live preview" : project.status}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs text-electric">
          {project.category} · {project.year}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{project.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-electric">
          View project <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
