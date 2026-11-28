"use client";

import { useEffect } from "react";
import { ArrowUpRight, X, CheckCircle2, Layers, Target, Cpu } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/data/portfolio";
import ProjectVisual from "./ProjectVisual";

interface WorksSectionProps {
  selectedCaseStudyId: string | null;
  onSelectCaseStudy: (id: string | null) => void;
}

export default function WorksSection({
  selectedCaseStudyId,
  onSelectCaseStudy,
}: WorksSectionProps) {
  const activeStudy: CaseStudy | undefined = CASE_STUDIES.find(
    (c) => c.id === selectedCaseStudyId
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelectCaseStudy(null);
    };
    if (selectedCaseStudyId) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCaseStudyId, onSelectCaseStudy]);

  return (
    <section id="works" className="relative py-20 sm:py-28">
      <div className="blob-ambient absolute top-1/3 -left-32 h-80 w-80 opacity-15" />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Case Studies &amp; Proof of Work
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
            My <span className="text-accent">Works</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:text-base">
            Real production architectures engineered for low overhead, high uptime, and measurable business outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="card-surface group flex flex-col justify-between rounded-3xl p-6 sm:p-7"
            >
              <div>
                {/* Top visual + number badge */}
                <div className="relative">
                  <ProjectVisual type={study.visualType} />
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(study.id)}
                    aria-label={`Open full case study for ${study.title}`}
                    className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-dark-ink shadow-lg transition-transform duration-300 hover:scale-110"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Number, Role & Title */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-3xl font-bold text-accent">
                    {study.number}
                  </span>
                  <span className="rounded-full border border-edge bg-obsidian/80 px-3 py-1 text-xs font-medium text-muted">
                    {study.role}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-xl leading-snug font-bold text-ink sm:text-2xl">
                  {study.title}
                </h3>

                {/* Stack Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-edge/90 bg-obsidian/70 px-2.5 py-1 text-[11px] font-medium text-ink/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Challenge / Architecture / Outcome */}
                <div className="mt-6 space-y-4 border-t border-edge/70 pt-5 text-sm leading-relaxed">
                  <div>
                    <h4 className="font-display flex items-center gap-1.5 text-xs font-bold tracking-wider text-accent uppercase">
                      <Target className="h-3.5 w-3.5" />
                      The Challenge
                    </h4>
                    <p className="mt-1 text-muted">{study.challenge}</p>
                  </div>

                  <div>
                    <h4 className="font-display flex items-center gap-1.5 text-xs font-bold tracking-wider text-accent uppercase">
                      <Layers className="h-3.5 w-3.5" />
                      The Architecture
                    </h4>
                    <p className="mt-1 text-muted">{study.architecture}</p>
                  </div>

                  <div className="rounded-2xl border border-accent/25 bg-accent/8 p-3.5">
                    <h4 className="font-display flex items-center gap-1.5 text-xs font-bold tracking-wider text-accent uppercase">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      The Outcome
                    </h4>
                    <p className="mt-1 font-medium text-ink">{study.outcome}</p>
                  </div>
                </div>
              </div>

              {/* Footer Metrics & Expand Button */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-edge/60 pt-4">
                <div className="flex flex-wrap gap-2">
                  {study.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-md bg-obsidian/80 px-2.5 py-1 text-[11px] font-semibold text-accent"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(study.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition-colors hover:text-accent"
                >
                  Deep Dive
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => onSelectCaseStudy(null)}
        >
          <div
            className="card-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onSelectCaseStudy(null)}
              aria-label="Close case study modal"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-edge bg-obsidian/80 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-bold text-accent">
                {activeStudy.number}
              </span>
              <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                {activeStudy.role}
              </span>
            </div>

            <h3
              id="case-study-modal-title"
              className="font-display mt-3 pr-10 text-2xl font-bold text-ink sm:text-3xl"
            >
              {activeStudy.title}
            </h3>

            <div className="mt-5">
              <ProjectVisual type={activeStudy.visualType} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {activeStudy.metrics.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent"
                >
                  {m}
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-display flex items-center gap-2 text-xs font-bold tracking-wider text-accent uppercase">
                  <Target className="h-4 w-4" /> The Challenge
                </h4>
                <p className="mt-1.5 text-muted">{activeStudy.challenge}</p>
              </div>

              <div>
                <h4 className="font-display flex items-center gap-2 text-xs font-bold tracking-wider text-accent uppercase">
                  <Layers className="h-4 w-4" /> What I Built (The Architecture)
                </h4>
                <p className="mt-1.5 text-muted">{activeStudy.architecture}</p>
              </div>

              <div className="rounded-2xl border border-accent/30 bg-accent/10 p-4">
                <h4 className="font-display flex items-center gap-2 text-xs font-bold tracking-wider text-accent uppercase">
                  <CheckCircle2 className="h-4 w-4" /> The Outcome
                </h4>
                <p className="mt-1.5 font-medium text-ink">{activeStudy.outcome}</p>
              </div>

              <div>
                <h4 className="font-display flex items-center gap-2 text-xs font-bold tracking-wider text-accent uppercase">
                  <Cpu className="h-4 w-4" /> Technology Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeStudy.stack.map((tech) => (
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
                onClick={() => onSelectCaseStudy(null)}
                className="rounded-full border border-edge px-5 py-2.5 text-xs font-semibold text-ink hover:border-accent hover:text-accent"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => onSelectCaseStudy(null)}
                className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm"
              >
                Build Something Similar
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
