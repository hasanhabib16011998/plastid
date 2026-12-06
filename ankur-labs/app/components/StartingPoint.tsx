"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Handshake,
  Layers,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  Webhook,
  Zap,
  type LucideIcon,
} from "lucide-react";

interface StageItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

interface StageCard {
  number: string;
  eyebrow: string;
  headlineLight: string;
  headlineBold: string;
  subtext: string;
  ctaHref: string;
  items: StageItem[];
}

const stageCards: StageCard[] = [
  {
    number: "01",
    eyebrow: "A NEW POSSIBILITY",
    headlineLight: "It doesn’t exist.",
    headlineBold: "Yet",
    subtext:
      "A new product, web platform, or multi-brand ecosystem built right from day one.",
    ctaHref: "/services/#pillar-02",
    items: [
      {
        title: "Turn an idea into a working product",
        description:
          "From system architecture to a live, production-ready launch",
        href: "/services/#pillar-05",
        icon: Rocket,
      },
      {
        title: "Launch a sub-second web platform",
        description:
          "Modern Next.js & headless CMS sites without WordPress bloat",
        href: "/services/#pillar-02",
        icon: Zap,
      },
      {
        title: "Run multiple brands from one core",
        description:
          "One centralized backend powering several websites at lower cloud cost",
        href: "/services/#pillar-02",
        icon: Layers,
      },
      {
        title: "Open a new digital revenue channel",
        description:
          "High-concurrency storefronts, bookings, or custom operations portals",
        href: "/services/#pillar-05",
        icon: Store,
      },
    ],
  },
  {
    number: "02",
    eyebrow: "AN EXISTING ROADBLOCK",
    headlineLight: "It works.",
    headlineBold: "Until it doesn’t",
    subtext:
      "Fragile code, slow servers, or unmonitored infrastructure holding your operations back.",
    ctaHref: "/services/#pillar-03",
    items: [
      {
        title: "“Our AI-built app crashes under real traffic.”",
        description:
          "Sanitize code, optimize databases, and harden it for production",
        href: "/services/#pillar-03",
        icon: ShieldCheck,
      },
      {
        title: "“Our servers and backups are unmonitored.”",
        description:
          "Containerized cloud infrastructure, automated backups, and 24/7 alerts",
        href: "/services/#pillar-04",
        icon: Server,
      },
      {
        title: "“Customers pay, but orders drop silently.”",
        description:
          "Resilient payment gateway webhooks with instant confirmation alerts",
        href: "/services/#pillar-04",
        icon: Webhook,
      },
      {
        title: "“We need a senior engineering team on call.”",
        description:
          "Ongoing maintenance, security patches, and speed optimization",
        href: "/services/#pillar-04",
        icon: Users,
      },
    ],
  },
  {
    number: "03",
    eyebrow: "A GROWTH BOTTLENECK",
    headlineLight: "It’s live.",
    headlineBold: "Now make it scale",
    subtext:
      "Plugging ad attribution leaks and making your brand visible across search and AI.",
    ctaHref: "/services/#pillar-01",
    items: [
      {
        title: "“Our paid ads are losing conversion data.”",
        description:
          "Server-side tracking that captures sales browser blockers drop",
        href: "/services/#pillar-01",
        icon: Activity,
      },
      {
        title: "“Google and AI search aren’t indexing us.”",
        description:
          "Technical SEO and AI-discovery files so search engines cite your brand",
        href: "/services/#pillar-01",
        icon: Sparkles,
      },
      {
        title: "“We can’t see where users drop off.”",
        description:
          "Clean conversion funnels and end-to-end analytics visibility",
        href: "/services/#pillar-01",
        icon: BarChart3,
      },
      {
        title: "“Our agency needs a technical partner.”",
        description:
          "Silent backend, tracking, and DevOps execution behind your brand",
        href: "/contact/",
        icon: Handshake,
      },
    ],
  },
];

export default function StartingPoint() {
  return (
    <section className="py-16 lg:py-24 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 lg:mb-14"
        >
          <div className="lg:col-span-7">
            <h2 className="text-4xl sm:text-5xl lg:text-[58px] font-medium tracking-tight leading-[1.04] text-grey-900">
              Where are you starting from?
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg leading-relaxed text-grey-600 max-w-xl lg:ml-auto">
              Most businesses come to us at one of three stages—launching from
              scratch, stabilizing an existing system, or scaling customer
              acquisition. Pick the situation that matches yours.
            </p>
          </div>
        </motion.div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
          {stageCards.map((card, cardIdx) => (
            <motion.div
              key={card.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: cardIdx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group/card relative bg-white rounded-3xl lg:rounded-[2rem] p-6 sm:p-8 border border-black/[0.06] shadow-[0_2px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_24px_54px_-16px_rgba(0,0,0,0.09)] hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle top-right architectural dot grid accent on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-4 w-36 h-36 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(178, 246, 227, 0.85) 1.5px, transparent 1.5px)",
                  backgroundSize: "14px 14px",
                  maskImage:
                    "radial-gradient(circle at top right, black 20%, transparent 72%)",
                  WebkitMaskImage:
                    "radial-gradient(circle at top right, black 20%, transparent 72%)",
                }}
              />

              {/* Top: Eyebrow + Split-weight Headline + Subtext */}
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint ring-4 ring-mint/30" />
                  <span className="text-[11px] font-mono font-semibold tracking-[0.14em] uppercase text-grey-500">
                    {card.number}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-grey-500">
                    {card.eyebrow}
                  </span>
                </div>

                <h3 className="text-[28px] sm:text-[32px] tracking-tight leading-[1.12] text-grey-900 mb-3">
                  <span className="font-normal text-grey-700">
                    {card.headlineLight}{" "}
                  </span>
                  <span className="font-semibold text-grey-900 relative inline-block">
                    {card.headlineBold}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 -bottom-0.5 w-full h-[3px] rounded-full bg-mint scale-x-0 group-hover/card:scale-x-100 origin-left transition-transform duration-500 ease-out"
                    />
                  </span>
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed text-grey-600 mb-6">
                  {card.subtext}
                </p>
              </div>

              {/* Middle: 4 Interactive Rows */}
              <ul className="relative z-10 divide-y divide-black/[0.07] border-t border-black/[0.07] flex-1">
                {card.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title}>
                      <Link
                        href={item.href}
                        className="group/row flex items-center gap-3.5 py-4 transition-colors"
                      >
                        <span className="w-10 h-10 rounded-xl bg-mint/35 group-hover/row:bg-mint text-grey-900 flex items-center justify-center shrink-0 transition-all duration-300 group-hover/row:scale-105">
                          <Icon className="w-[18px] h-[18px] stroke-[1.75]" />
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-grey-900 leading-snug group-hover/row:text-black transition-colors">
                            {item.title}
                          </p>
                          <p className="text-xs sm:text-[13px] text-grey-500 leading-snug mt-0.5">
                            {item.description}
                          </p>
                        </div>

                        <span className="w-8 h-8 rounded-full border border-black/10 group-hover/row:border-grey-900 group-hover/row:bg-grey-900 text-grey-600 group-hover/row:text-mint flex items-center justify-center shrink-0 transition-all duration-300">
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
