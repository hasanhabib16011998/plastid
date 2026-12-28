"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  FolderGit2,
  Layers,
  Target,
  UserCheck,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

function Github({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

type FilterCategory = "All" | ProjectItem["category"];

const FILTER_OPTIONS: FilterCategory[] = [
  "All",
  "Full-Stack",
  "Frontend",
  "IoT & Systems",
];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const activeProject = PROJECTS.find((p) => p.id === selectedProjectId);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProjectId(null);
    };
    if (selectedProjectId) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProjectId]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="blob-ambient absolute top-1/4 -right-28 h-80 w-80 opacity-15" />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Open-Source &amp; Engineering Repositories
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
            My <span className="text-accent">Projects</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:text-base">
            A curated catalog of full-stack platforms, interactive frontends, and IoT systems with source code available on GitHub.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? "bg-accent text-dark-ink shadow-[0_6px_20px_hsla(110,75%,60%,0.3)]"
                    : "border border-edge bg-surface/80 text-muted hover:border-accent/60 hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="card-surface group flex flex-col justify-between rounded-3xl p-6 sm:p-7"
            >
              <div>
                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display flex h-10 w-10 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-sm font-bold text-accent">
                      {project.number}
                    </span>
                    <div>
                      <span className="block text-[11px] font-semibold tracking-wider text-accent uppercase">
                        {project.categoryLabel}
                      </span>
                      <span className="text-xs text-muted">
                        {project.projectName}
                      </span>
                    </div>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.projectName} on GitHub`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-edge bg-obsidian/80 text-ink transition-colors hover:border-accent hover:bg-accent hover:text-dark-ink"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>

                {/* Title & Role */}
                <h3 className="font-display mt-5 text-xl leading-snug font-bold text-ink transition-colors group-hover:text-accent">
                  {project.title}
                </h3>

                <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <UserCheck className="h-3.5 w-3.5 text-accent" />
                    {project.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    {project.duration}
                  </span>
                </div>

                {/* Short Description */}
                <p className="mt-3.5 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-edge/90 bg-obsidian/75 px-2.5 py-1 text-[11px] font-medium text-ink/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-edge/60 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  View Details &amp; Contribution
                </button>

                <div className="flex items-center gap-3">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition-colors hover:text-accent"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5 text-accent" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition-colors hover:text-accent"
                  >
                    View Repository
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detailed Project Metadata Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedProjectId(null)}
        >
          <div
            className="card-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProjectId(null)}
              aria-label="Close project details modal"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-edge bg-obsidian/80 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 pr-10">
              <span className="font-display text-2xl font-bold text-accent">
                {activeProject.number}
              </span>
              <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                {activeProject.categoryLabel}
              </span>
              <span className="rounded-full border border-edge bg-obsidian px-3 py-1 text-xs text-muted">
                {activeProject.role}
              </span>
              <span className="rounded-full border border-edge bg-obsidian px-3 py-1 text-xs text-muted">
                {activeProject.duration}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="font-display mt-3 pr-10 text-2xl font-bold text-ink sm:text-3xl"
            >
              {activeProject.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {activeProject.whatItIs}
            </p>

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              {/* Key Features */}
              <div>
                <h4 className="font-display flex items-center gap-2 text-xs font-bold tracking-wider text-accent uppercase">
                  <Layers className="h-4 w-4" /> Key Features
                </h4>
                <ul className="mt-2 space-y-2">
                  {activeProject.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-muted"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges */}
              <div className="rounded-2xl border border-edge/80 bg-obsidian/70 p-4">
                <h4 className="font-display flex items-center gap-2 text-xs font-bold tracking-wider text-accent uppercase">
                  <Target className="h-4 w-4" /> Technical Challenge
                </h4>
                <p className="mt-1.5 text-muted">{activeProject.challenges}</p>
              </div>

              {/* My Contribution */}
              <div className="rounded-2xl border border-accent/25 bg-accent/8 p-4">
                <h4 className="font-display flex items-center gap-2 text-xs font-bold tracking-wider text-accent uppercase">
                  <Code2 className="h-4 w-4" /> My Contribution
                </h4>
                <ul className="mt-2 space-y-2">
                  {activeProject.myContribution.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-ink"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-display flex items-center gap-2 text-xs font-bold tracking-wider text-accent uppercase">
                  <Cpu className="h-4 w-4" /> Tech Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-edge bg-obsidian px-3 py-1 text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-edge/70 pt-5">
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                className="rounded-full border border-edge px-5 py-2.5 text-xs font-semibold text-ink hover:border-accent hover:text-accent"
              >
                Close
              </button>
              {activeProject.liveDemoUrl && (
                <a
                  href={activeProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 text-xs font-semibold text-accent hover:bg-accent hover:text-dark-ink"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm"
              >
                <Github className="h-4 w-4" />
                View Repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
