"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";
import PrimaryButton from "@/components/ui/PrimaryButton";

interface ServicePillar {
  number: string;
  title: string;
  tag: string;
  headline: string;
  overview: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

const servicePillars: ServicePillar[] = [
  {
    number: "01",
    title: "Next.js Growth & AI-SEO Engine",
    tag: "48-HOUR SPRINT",
    headline: "Capture 100% of Your Ad Data and Rank in AI Search.",
    overview:
      "Modern Next.js websites are fast, but developers routinely ship them with browser-only tracking and missing crawler configurations. As a result, iOS privacy updates and ad-blockers drop up to 25% of your purchase conversions, and generative search engines skip your brand.",
    deliverables: [
      "Server-Side Google Tag Manager (GTM) container setup and deployment.",
      "Dual Meta Pixel and Meta Conversions API (CAPI) integration with exact event_id deduplication for zero duplicate reporting.",
      "Custom Google Analytics 4 (GA4) e-commerce and lead conversion funnels.",
      "Full Google Search Console (GSC) domain verification and indexing audit.",
      "Native Next.js App Router dynamic sitemap.ts, robots.ts, and structured JSON-LD schema.",
      "Official llms.txt specification file so ChatGPT, Perplexity, and Gemini index and cite your business accurately.",
    ],
    image: "/services/pillar-01-seo.jpg",
    imageAlt: "Next.js Growth and AI-SEO Engine",
  },
  {
    number: "02",
    title: "Multi-Brand Headless Web Architecture",
    tag: "5–7 DAY BUILD",
    headline: "Sub-Second Speed Without WordPress Bloat or Multiplied Server Bills.",
    overview:
      "Managing multiple WordPress installations means constant plugin conflicts, slow load times, security vulnerabilities, and paying for separate hosting accounts. We consolidate your digital presence onto a modern decoupled stack.",
    deliverables: [
      "Custom Next.js App Router standalone frontends engineered for 95+ Google PageSpeed scores.",
      "Centralized PayloadCMS or Strapi headless backend capable of serving 1 to 4 separate brand websites from one secure dashboard.",
      "PostgreSQL database architecture with role-based access control (RBAC).",
      "Automated media offloading to AWS S3 or Cloudflare R2 so high-resolution assets load globally via CDN without filling your server disk.",
    ],
    image: "/services/pillar-02-headless.jpg",
    imageAlt: "Multi-Brand Headless Web Architecture",
  },
  {
    number: "03",
    title: "Vibe-Code to Production Rescue",
    tag: "72-HOUR LAUNCHPAD",
    headline: "Turn Your AI Prototype Into a Secure, Scalable Product.",
    overview:
      "AI coding tools like Cursor, Lovable, Bolt, and v0 make prototyping effortless, but they frequently ship exposed environment variables, unindexed databases, missing rate limits, and memory leaks that crash under real user traffic.",
    deliverables: [
      "Full security audit: securing .env secrets, API route protection, and rate-limiting against abuse.",
      "Database hardening: PostgreSQL schema optimization, query indexing, and connection pooling.",
      "Performance layer: Redis caching (including semantic caching for AI API cost reduction) and Cloudflare CDN integration.",
      "Production deployment: Docker containerization with strict memory caps, SSL configuration, and zero-downtime CI/CD pipelines.",
    ],
    image: "/services/pillar-03-rescue.jpg",
    imageAlt: "Vibe-Code to Production Rescue",
  },
  {
    number: "04",
    title: "Managed Cloud, DevOps & Payment Gateways",
    tag: "SPRINT OR MONTHLY RETAINER",
    headline: "24/7 Infrastructure Telemetry and Zero-Drop Checkouts.",
    overview:
      "Unmonitored servers and fragile payment listeners cost businesses real revenue. We harden your Linux VPS infrastructure and ensure every customer payment is recorded reliably.",
    deliverables: [
      "Idempotent bKash and SSLCommerz payment webhook listeners with signature verification, automated retry queues, and database reconciliation.",
      "Real-time Telegram or Discord operational alerts for confirmed orders, server CPU/RAM spikes, and application errors.",
      "Docker Compose orchestration with cgroups memory isolation and swap configuration.",
      "Automated daily encrypted PostgreSQL backups (pg_dump) streamed to AWS S3 or Cloudflare R2.",
      "24/7 Prometheus and Grafana uptime and resource monitoring dashboards, SSL renewals, and monthly security patching.",
    ],
    image: "/services/pillar-04-devops.jpg",
    imageAlt: "Managed Cloud, DevOps and Payment Webhooks",
  },
  {
    number: "05",
    title: "Custom Enterprise Software & Modular Systems",
    tag: "CUSTOM ARCHITECTURE",
    headline: "Tailored Backends, Dashboards, and Internal Operations Software.",
    overview:
      "For growing enterprises outgrowing spreadsheets and off-the-shelf plugins, we architect custom full-stack platforms built on NestJS, Django, Next.js, and PostgreSQL.",
    deliverables: [
      "High-concurrency D2C e-commerce storefronts and cross-platform mobile app backends.",
      "Custom inventory management, procurement, billing, and employee operations dashboards.",
      "Industrial IoT telemetry pipelines, MQTT message broker architectures, and real-time hardware monitoring dashboards.",
    ],
    image: "/services/pillar-05-enterprise.jpg",
    imageAlt: "Custom Enterprise Software and Modular Systems",
  },
];

export default function ServicesClient() {
  const headerImageRef = useRef<HTMLSpanElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardWrapperRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const imgBox = headerImageRef.current;
    if (!imgBox) return;

    const targetWidth = imgBox.offsetWidth;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgBox,
        { width: 0, opacity: 0 },
        {
          width: targetWidth,
          opacity: 1,
          duration: 1.1,
          ease: "power3.inOut",
          delay: 0.45,
        }
      );
      gsap.fromTo(
        imgBox.querySelector("div"),
        { scale: 1.4 },
        { scale: 1, duration: 1.3, ease: "power3.out", delay: 0.45 }
      );
    });

    return () => ctx.revert();
  }, []);

  const showMintCursor = () => {
    document.dispatchEvent(
      new CustomEvent("component-cursor", {
        detail: { active: true, icon: "arrow-up-right", text: null },
      })
    );
  };

  const hideMintCursor = () => {
    document.dispatchEvent(
      new CustomEvent("component-cursor", {
        detail: { active: false, icon: null, text: null },
      })
    );
  };

  useEffect(() => {
    return () => {
      hideMintCursor();
    };
  }, []);

  const CARD_HEIGHT = 580;
  const STACK_BASE_TOP = 20;
  const STACK_STEP = 84;

  const scrollToCard = (index: number) => {
    const deck = deckRef.current;
    if (!deck) return;
    const deckTop = deck.getBoundingClientRect().top + window.scrollY;
    const targetTop =
      deckTop + index * CARD_HEIGHT - (STACK_BASE_TOP + index * STACK_STEP);
    window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  };

  return (
    <div className="bg-[#EFEEEC] text-grey-900 min-h-screen">
      {/* Section 1: Page Header */}
      <section className="pt-32 lg:pt-40 pb-12 lg:pb-16 px-4 lg:px-10">
        <div className="max-w-[1440px] mx-auto">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-grey-500 mb-6 lg:mb-8"
          >
            <Link
              href="/"
              className="hover:text-grey-900 transition-colors duration-200"
            >
              Home
            </Link>
            <span>/</span>
            <span className="text-grey-900">Services</span>
          </nav>

          {/* Eyebrow */}
          <p className="text-xs lg:text-sm font-semibold uppercase tracking-[0.14em] text-grey-600 mb-4 lg:mb-5">
            FULL-STACK INFRASTRUCTURE &amp; GROWTH CAPABILITIES
          </p>

          {/* Main Split Header matching reference */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center text-[48px] sm:text-[64px] lg:text-[92px] font-medium tracking-tight leading-[0.98] text-grey-900 mb-5">
                <span>Our</span>
                <span
                  ref={headerImageRef}
                  className="inline-block w-14 h-12 sm:w-20 sm:h-16 lg:w-24 lg:h-20 rounded-xl overflow-hidden mx-3 sm:mx-4 shrink-0 align-middle"
                >
                  <div
                    style={{ backgroundImage: "url('/services/header.webp')" }}
                    className="w-full h-full bg-cover bg-center"
                  />
                </span>
                <span>Services</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-medium tracking-tight leading-[1.12] text-grey-900 max-w-2xl">
                Engineering Systems Built for Uptime, Speed, and Attribution.
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-1 flex flex-col items-start gap-6">
              <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-grey-700 font-normal max-w-xl">
                From rapid 48-hour technical sprints to ongoing DevOps retainers
                and custom enterprise software, every engagement is engineered
                for measurable commercial return.
              </p>

              <PrimaryButton url="/contact/" label="Connect With Us" />
            </div>
          </div>
        </div>
      </section>

      {/* Sections 2–6: Stacking Sticky Service Cards */}
      <section className="px-3 sm:px-4 lg:px-6 pb-20 lg:pb-28">
        <div
          ref={deckRef}
          className="max-w-[1440px] mx-auto relative flex flex-col gap-6 lg:gap-0 lg:grid lg:grid-cols-1 lg:[grid-template-rows:repeat(5,580px)]"
        >
          {servicePillars.map((pillar, index) => {
            const stickyTop = STACK_BASE_TOP + index * STACK_STEP;
            const remainingCards = servicePillars.length - 1 - index;
            const compensatePad = remainingCards * STACK_STEP;

            return (
              <div
                key={pillar.number}
                id={`pillar-${pillar.number}`}
                ref={(el) => {
                  cardWrapperRefs.current[index] = el;
                }}
                className="lg:[grid-column:1] lg:[grid-row:var(--card-row)] pointer-events-none"
                style={
                  {
                    "--card-row": `${index + 1} / -1`,
                    zIndex: 10 + index,
                  } as React.CSSProperties
                }
              >
                <div
                  className="lg:sticky lg:top-[var(--stack-top)] lg:pb-[var(--stack-pad)] pointer-events-none"
                  style={
                    {
                      "--stack-top": `${stickyTop}px`,
                      "--stack-pad": `${compensatePad}px`,
                    } as React.CSSProperties
                  }
                >
                  <article
                    onMouseEnter={showMintCursor}
                    onMouseLeave={hideMintCursor}
                    className="pointer-events-auto group bg-[#F6F5F2] border-t border-black/15 rounded-t-3xl lg:rounded-t-[2rem] rounded-b-3xl lg:rounded-b-2xl shadow-[0_-12px_32px_rgba(0,0,0,0.04)] px-5 sm:px-8 lg:px-10 pt-5 sm:pt-6 pb-8 lg:pb-9 lg:h-[580px] flex flex-col justify-between lg:cursor-none"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 h-full flex-1 min-h-0">
                      {/* Left Column: Title bar (visible when stacked) + Content */}
                      <div className="lg:col-span-7 flex flex-col justify-between gap-6 lg:gap-6 min-h-0">
                        {/* Top Header Strip — stays visible when next card stacks over it */}
                        <div
                          onClick={() => scrollToCard(index)}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pb-1 lg:min-h-[60px] cursor-pointer lg:cursor-none"
                        >
                          <div className="flex items-baseline gap-3 lg:gap-4 min-w-0">
                            <span className="text-xs sm:text-sm font-mono font-semibold text-grey-500 shrink-0">
                              {pillar.number}
                            </span>
                            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-medium tracking-tight leading-[1.08] text-grey-900">
                              {pillar.title}
                            </h2>
                          </div>

                          <span className="self-start sm:self-center shrink-0 px-3 py-1 rounded-full bg-mint text-grey-900 text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap">
                            {pillar.tag}
                          </span>
                        </div>

                        {/* Lower 2-Column Content: Overview (left) + What We Deliver (right) */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start lg:mt-auto">
                          {/* Overview Column */}
                          <div className="md:col-span-6 flex flex-col gap-3">
                            <h3 className="text-lg sm:text-xl font-medium tracking-tight leading-snug text-grey-900">
                              {pillar.headline}
                            </h3>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-grey-600">
                              {pillar.overview}
                            </p>
                            <div className="pt-2">
                              <Link
                                href="/contact/"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-grey-900 hover:text-grey-600 transition-colors"
                              >
                                Discuss Pillar {pillar.number}
                                <ArrowUpRight className="w-4 h-4" />
                              </Link>
                            </div>
                          </div>

                          {/* Deliverables Column (matching hairline-divided list in reference) */}
                          <div className="md:col-span-6 flex flex-col">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-grey-500 mb-2">
                              What We Deliver
                            </span>
                            <ul className="divide-y divide-black/10 border-t border-black/10">
                              {pillar.deliverables.map((item, itemIdx) => (
                                <li
                                  key={itemIdx}
                                  className="py-2 text-[13px] leading-snug text-grey-800"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Large Rounded Visual (top slice remains visible when stacked) */}
                      <div className="lg:col-span-5 flex flex-col min-h-0">
                        <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden bg-grey-200">
                          <img
                            src={pillar.image}
                            alt={pillar.imageAlt}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="px-4 lg:px-10 pb-20 lg:pb-28">
        <div className="max-w-[1440px] mx-auto bg-grey-900 text-white rounded-3xl lg:rounded-[2.5rem] px-6 sm:px-10 lg:px-16 py-12 lg:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mint mb-3">
              READY TO SHIP
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.08]">
              Need a 48-hour sprint or a dedicated engineering partner?
            </h2>
          </div>

          <PrimaryButton url="/contact/" label="Start a Conversation" />
        </div>
      </section>
    </div>
  );
}
