"use client";

import { Cloud, Cpu, Globe, TrendingUp, Film } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";

export default function SkillsSection() {
  const renderIcon = (icon: SkillCategory["icon"]) => {
    switch (icon) {
      case "cloud":
        return <Cloud className="h-6 w-6 text-accent" />;
      case "cpu":
        return <Cpu className="h-6 w-6 text-accent" />;
      case "globe":
        return <Globe className="h-6 w-6 text-accent" />;
      case "chart":
        return <TrendingUp className="h-6 w-6 text-accent" />;
      case "film":
        return <Film className="h-6 w-6 text-accent" />;
    }
  };

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="blob-ambient absolute bottom-12 -left-24 h-72 w-72 opacity-15" />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Technical Arsenal
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
            My <span className="text-accent">Skills</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:text-base">
            Grouped into five focused domains spanning cloud infrastructure, backend architecture, full-stack web, server-side growth analytics, and creative production.
          </p>
        </div>

        {/* Horizontal Dark Skill Rows inspired directly by preview.png */}
        <div className="mx-auto flex max-w-4xl flex-col gap-5">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="card-flat group rounded-3xl p-6 sm:p-7"
            >
              <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-12 md:items-center">
                {/* Left Category Label */}
                <div className="flex items-center gap-3.5 md:col-span-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 transition-colors group-hover:bg-accent/15">
                    {renderIcon(category.icon)}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                      {category.title}
                    </h3>
                  </div>
                </div>

                {/* Right Scannable Skill Pills */}
                <div className="flex flex-wrap gap-2 md:col-span-7">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-obsidian/80 px-3 py-1.5 text-xs font-medium text-ink/90 transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
