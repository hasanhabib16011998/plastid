"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Users } from "lucide-react";
import { SERVICES } from "@/data/portfolio";

interface ServicesSectionProps {
  onSelectService: (inquiryOption: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="blob-ambient absolute top-24 -right-28 h-80 w-80 opacity-15" />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Outcome-Driven Engagements
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
            My <span className="text-accent">Services</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:text-base">
            Four clear pillars designed to take your infrastructure, web stack, or conversion tracking from fragile to production-grade.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const isOpen = expandedIndex === idx;
            return (
              <div
                key={service.number}
                className="card-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8"
              >
                <div>
                  {/* Header Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-base font-bold text-accent">
                        {service.number}
                      </span>
                      {service.badge && (
                        <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-label={`Toggle details for ${service.title}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-edge bg-obsidian/70 text-muted transition-colors hover:border-accent hover:text-accent lg:hidden"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-accent" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <h3 className="font-display mt-5 text-xl leading-snug font-bold text-ink sm:text-2xl">
                    {service.title}
                  </h3>

                  {/* Who it's for */}
                  <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-edge/80 bg-obsidian/65 p-3.5 text-sm">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <p className="text-muted">
                      <span className="font-semibold text-ink">Who it&apos;s for: </span>
                      {service.whoItsFor}
                    </p>
                  </div>

                  {/* Deliverables (always visible on desktop, collapsible on mobile) */}
                  <div
                    className={`mt-5 space-y-2.5 ${
                      isOpen ? "block" : "hidden lg:block"
                    }`}
                  >
                    <p className="font-display text-xs font-bold tracking-wider text-accent uppercase">
                      Deliverables
                    </p>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 border-t border-edge/60 pt-5">
                  <a
                    href="#contact"
                    onClick={() => onSelectService(service.inquiryOption)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-85"
                  >
                    Inquire About This Service
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
