"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CloudCog,
  Layers,
  TrendingUp,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  HERO_DATA,
  WHAT_I_DO,
  FEATURED_PREVIEWS,
  CTA_BANNER,
} from "@/data/portfolio";
import ProjectVisual from "./ProjectVisual";

interface HeroSectionProps {
  onSelectCaseStudy: (id: string) => void;
}

export default function HeroSection({ onSelectCaseStudy }: HeroSectionProps) {
  const renderPillarIcon = (icon: "cloud" | "layers" | "trending") => {
    switch (icon) {
      case "cloud":
        return <CloudCog className="h-6 w-6 text-accent" />;
      case "layers":
        return <Layers className="h-6 w-6 text-accent" />;
      case "trending":
        return <TrendingUp className="h-6 w-6 text-accent" />;
    }
  };

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pt-40">
      {/* Ambient Green Glowing Blobs (matching starter template) */}
      <div className="blob-ambient absolute -top-24 -left-24 h-72 w-72 sm:h-96 sm:w-96" />
      <div className="blob-ambient absolute top-64 -right-24 h-64 w-64 sm:h-80 sm:w-80" />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Section 1: Above-the-Fold Hero */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-surface/90 px-4 py-1.5 text-[11px] font-semibold tracking-wider text-accent uppercase sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{HERO_DATA.eyebrow}</span>
          </div>

          <h1 className="font-display text-4xl leading-[1.1] font-bold tracking-tight text-ink sm:text-5xl lg:text-[4.25rem]">
            {HERO_DATA.headlineStart}{" "}
            <span className="text-accent">{HERO_DATA.headlineAccent}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {HERO_DATA.subheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={HERO_DATA.primaryCta.href}
              className="btn-glow inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base"
            >
              {HERO_DATA.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={HERO_DATA.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-edge bg-surface/80 px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-accent hover:text-accent sm:text-base"
            >
              {HERO_DATA.secondaryCta.label}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Quick Trust Strip */}
          <div className="mt-12 grid grid-cols-1 gap-3 rounded-2xl border border-edge/80 bg-surface/60 p-4 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
            {HERO_DATA.trustStrip.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-2 text-xs font-medium text-ink sm:text-[13px]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: What I Do (3-Column Snapshot) */}
        <div className="mt-24">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-accent uppercase">
                Core Disciplines
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-4xl">
                What I <span className="text-accent">Do</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted">
              End-to-end ownership from bare-metal Linux servers and resilient backends to high-converting frontends and zero-drop attribution.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHAT_I_DO.map((pillar) => (
              <div
                key={pillar.number}
                className="card-surface group relative flex flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10">
                      {renderPillarIcon(pillar.icon)}
                    </div>
                    <span className="font-display text-2xl font-bold text-accent/80">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-accent">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Featured Work Preview (Selected Production Systems) */}
        <div className="mt-24">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              Featured Work Preview
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-4xl">
              Selected <span className="text-accent">Production Systems</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_PREVIEWS.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectCaseStudy(item.id)}
                className="card-surface group relative flex cursor-pointer flex-col justify-between rounded-3xl p-5"
              >
                <div>
                  <div className="relative">
                    <ProjectVisual type={item.visualType} />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-accent text-dark-ink shadow-md transition-transform duration-300 group-hover:scale-110"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-accent">
                      {item.number}
                    </span>
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-medium text-accent">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                  Inspect Architecture
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="#works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              View All Case Studies
              <ArrowRight className="h-4 w-4 text-accent" />
            </a>
          </div>
        </div>

        {/* Section 4: Brief Personal Intro & CTA Banner */}
        <div className="mt-24">
          <div className="card-surface relative overflow-hidden rounded-3xl p-8 sm:p-10 lg:p-12">
            <div className="blob-ambient absolute -right-16 -bottom-16 h-56 w-56 opacity-30" />
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="font-display text-2xl leading-snug font-bold text-ink sm:text-3xl">
                  {CTA_BANNER.headline}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                  {CTA_BANNER.copy}
                </p>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                <a
                  href={CTA_BANNER.ctaHref}
                  className="btn-glow inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base"
                >
                  {CTA_BANNER.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
