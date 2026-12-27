"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Gamepad2, Github, Layers, Users } from "lucide-react";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/projects";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Backend & AI",
  "Full-Stack",
  "Distributed & Systems",
  "QA & Testing",
];

function statusStyle(status: ProjectItem["status"]): string {
  switch (status) {
    case "Completed":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
    case "In Progress":
      return "border-amber-500/30 bg-amber-500/10 text-amber-300";
    case "Experimental":
      return "border-purple-500/30 bg-purple-500/10 text-purple-300";
  }
}

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="glass-card group flex flex-col overflow-hidden rounded-2xl transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-950/30">
      <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-slate-700/80 bg-slate-950/85 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 backdrop-blur">
            {project.projectType}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur ${statusStyle(project.status)}`}
          >
            {project.status} · {project.statusDetail}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-snug text-white">{project.title}</h3>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.shortDesc}</p>

        <div className="mt-4 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3 text-xs leading-relaxed text-slate-300">
          <span className="font-semibold text-cyan-300">Problem solved: </span>
          {project.problem}
        </div>

        <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-300">
          {project.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-start gap-2 rounded-lg border border-purple-500/20 bg-purple-500/5 px-3 py-2 text-xs text-slate-300">
          <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-300" aria-hidden="true" />
          <span>
            <strong className="text-purple-200">Role:</strong> {project.role}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            View Repository
          </a>

          {project.secondaryRepoUrl && (
            <a
              href={project.secondaryRepoUrl.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              {project.secondaryRepoUrl.label}
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600/20 px-3 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-600/30"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const featuredProjects = useMemo(() => {
    const base = PROJECTS.filter((p) => p.featured);
    if (activeCategory === "All") return base;
    return base.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const otherProjects = useMemo(() => PROJECTS.filter((p) => !p.featured), []);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            03 / Portfolio
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Featured Software &amp; Backend Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Prioritized backend, full-stack, QA automation, and distributed systems repositories—with
            implemented capabilities separated from planned/demo scope.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((cat) => {
            const selected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selected
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow"
                    : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {otherProjects.length > 0 && activeCategory === "All" && (
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-2.5">
            <Gamepad2 className="h-5 w-5 text-purple-400" aria-hidden="true" />
            <h3 className="text-xl font-bold text-white">
              Additional Academic Project (3D Graphics &amp; Intelligent Systems)
            </h3>
            <Layers className="ml-auto hidden h-4 w-4 text-slate-500 sm:block" aria-hidden="true" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {otherProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
