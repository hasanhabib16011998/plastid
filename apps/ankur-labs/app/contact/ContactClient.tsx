"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const startingStages = [
  { id: "new", number: "01", label: "New Product / Platform" },
  { id: "rescue", number: "02", label: "Stabilize / Rescue" },
  { id: "growth", number: "03", label: "Growth & AI-SEO" },
];

const serviceOptions = [
  "Next.js Growth & AI-SEO (48h Sprint)",
  "Multi-Brand Headless Architecture",
  "Vibe-Code to Production Rescue (72h)",
  "Managed Cloud, DevOps & Webhooks",
  "Custom Enterprise Software",
];

const engagementOptions = [
  "48–72 Hour Sprint",
  "5–7 Day Build",
  "Monthly Retainer",
  "Custom Scope",
];

const nextSteps = [
  {
    step: "01",
    title: "Technical Triage",
    description:
      "A senior engineer reviews your brief, stack, or bottleneck directly—no sales handoff.",
  },
  {
    step: "02",
    title: "Clear Scope & Timeline",
    description:
      "Within 24 hours you get a focused architecture outline, timeline, and transparent estimate.",
  },
  {
    step: "03",
    title: "Rapid Execution",
    description:
      "We kick off with a dedicated channel, clear milestones, and measurable production delivery.",
  },
];

export default function ContactClient() {
  const [selectedStage, setSelectedStage] = useState<string>("new");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    serviceOptions[0],
  ]);
  const [engagement, setEngagement] = useState<string>(engagementOptions[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const CONTACT_EMAIL = "ankurlabs@gmail.com";
  const CONTACT_PHONE = "+8801969791730";

  const copyToClipboard = (text: string, setCopied: (v: boolean) => void) => {
    const finish = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(finish).catch(() => {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        finish();
      });
      return;
    }

    if (typeof document !== "undefined") {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      finish();
    }
  };

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleCopyEmail = () => copyToClipboard(CONTACT_EMAIL, setCopiedEmail);
  const handleCopyPhone = () => copyToClipboard(CONTACT_PHONE, setCopiedPhone);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setCompany("");
    setUrl("");
    setMessage("");
  };

  return (
    <div className="bg-[#EFEEEC] text-grey-900 min-h-screen">
      {/* Page Header */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-10 lg:pb-14 px-4 lg:px-10">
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
            <span className="text-grey-900">Contact</span>
          </nav>

          {/* Eyebrow */}
          <p className="text-xs lg:text-sm font-semibold uppercase tracking-[0.14em] text-grey-600 mb-4">
            START A TECHNICAL SPRINT OR ENGAGEMENT
          </p>

          {/* Split Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-heading text-[26px] sm:text-4xl lg:text-[54px] font-normal tracking-tight leading-[1.15] text-grey-900 mb-4">
                Get in Touch
              </h1>
              <p className="font-display text-lg sm:text-xl lg:text-2xl font-medium tracking-tight leading-snug text-grey-800 max-w-2xl">
                Tell us where you&apos;re starting from—we&apos;ll reply with a
                clear technical plan within 24 hours.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/[0.08] text-xs sm:text-sm font-medium text-grey-800">
                <span className="w-2 h-2 rounded-full bg-mint ring-4 ring-mint/40" />
                Accepting new sprints &amp; retainers
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Contact Layout */}
      <section className="px-4 lg:px-10 pb-20 lg:pb-24">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Interactive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-white rounded-3xl lg:rounded-[2rem] p-6 sm:p-8 lg:p-10 border border-black/[0.06] shadow-[0_2px_24px_rgba(0,0,0,0.03)]"
          >
            {submitted ? (
              <div className="py-10 sm:py-14 flex flex-col items-start gap-6">
                <span className="w-14 h-14 rounded-2xl bg-mint text-grey-900 flex items-center justify-center">
                  <Check className="w-7 h-7 stroke-[2.2]" />
                </span>

                <div>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-normal tracking-tight text-grey-900 mb-3">
                    Brief Received
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-grey-700 max-w-lg">
                    Thanks, <span className="font-semibold text-grey-900">{name}</span>.
                    We&apos;ve logged your inquiry and will follow up at{" "}
                    <span className="font-semibold text-grey-900">{email}</span>{" "}
                    within 24 hours.
                  </p>
                </div>

                {selectedServices.length > 0 && (
                  <div className="w-full pt-4 border-t border-black/10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-grey-500 mb-3">
                      Selected Scope ({engagement})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedServices.map((srv) => (
                        <span
                          key={srv}
                          className="px-3 py-1.5 rounded-full bg-[#F6F5F2] border border-black/[0.08] text-xs font-medium text-grey-800"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3 rounded-full bg-grey-900 text-white text-sm font-medium hover:bg-grey-800 transition-colors cursor-pointer"
                  >
                    Send Another Brief
                  </button>
                  <Link
                    href="/services/"
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-black/15 text-sm font-medium text-grey-900 hover:bg-[#F6F5F2] transition-colors"
                  >
                    Explore Services <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {/* 01: Starting Stage */}
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-grey-500 mb-3">
                    01 — Where are you starting from?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {startingStages.map((stage) => {
                      const active = selectedStage === stage.id;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => setSelectedStage(stage.id)}
                          className={`text-left px-4 py-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col gap-1 ${
                            active
                              ? "bg-grey-900 text-white border-grey-900"
                              : "bg-[#F6F5F2] text-grey-800 border-black/[0.07] hover:border-black/25"
                          }`}
                        >
                          <span
                            className={`text-[11px] font-mono font-semibold ${
                              active ? "text-mint" : "text-grey-500"
                            }`}
                          >
                            {stage.number}
                          </span>
                          <span className="font-display text-sm font-medium leading-snug">
                            {stage.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 02: Services Needed */}
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-grey-500 mb-3">
                    02 — Capabilities Needed (Select all that apply)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium border transition-all duration-200 cursor-pointer ${
                            active
                              ? "bg-mint text-grey-900 border-mint font-semibold"
                              : "bg-white text-grey-700 border-black/15 hover:border-grey-900"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 03: Engagement Type */}
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-grey-500 mb-3">
                    03 — Target Engagement
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {engagementOptions.map((option) => {
                      const active = engagement === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setEngagement(option)}
                          className={`px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium border transition-all duration-200 cursor-pointer ${
                            active
                              ? "bg-grey-900 text-white border-grey-900"
                              : "bg-[#F6F5F2] text-grey-700 border-black/[0.08] hover:border-black/30"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 04: Contact Details */}
                <div className="pt-2 border-t border-black/[0.07] flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-grey-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-[#F6F5F2] border border-black/[0.08] text-sm text-grey-900 placeholder:text-grey-400 focus:outline-none focus:border-grey-900 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-grey-700 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F6F5F2] border border-black/[0.08] text-sm text-grey-900 placeholder:text-grey-400 focus:outline-none focus:border-grey-900 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-grey-700 mb-1.5"
                      >
                        Company / Brand
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company or agency name"
                        className="w-full px-4 py-3 rounded-xl bg-[#F6F5F2] border border-black/[0.08] text-sm text-grey-900 placeholder:text-grey-400 focus:outline-none focus:border-grey-900 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-url"
                        className="block text-xs font-semibold text-grey-700 mb-1.5"
                      >
                        Website or App URL
                      </label>
                      <input
                        id="contact-url"
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://yoursite.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F6F5F2] border border-black/[0.08] text-sm text-grey-900 placeholder:text-grey-400 focus:outline-none focus:border-grey-900 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-grey-700 mb-1.5"
                    >
                      Project Brief or Bottleneck
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your current stack, what you're trying to ship or fix, and any target deadline..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F6F5F2] border border-black/[0.08] text-sm text-grey-900 placeholder:text-grey-400 focus:outline-none focus:border-grey-900 focus:bg-white transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-grey-500 leading-relaxed">
                    Direct to engineering. NDA available upon request.
                  </p>

                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-x-2 px-7 py-3.5 rounded-full font-medium text-sm bg-grey-900 text-white hover:bg-mint hover:text-grey-900 transition-all duration-300 cursor-pointer shrink-0"
                  >
                    <span>Send Inquiry</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Right Column: Direct Channels + What Happens Next */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Dark Direct Contact Card */}
            <div className="bg-[#0B0B0B] text-white rounded-3xl lg:rounded-[2rem] p-6 sm:p-8 flex flex-col gap-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mint mb-2">
                  DIRECT CHANNELS
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-white">
                  Prefer a direct line?
                </h3>
              </div>

              <div className="flex flex-col gap-4 divide-y divide-white/10">
                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-white/10 text-mint flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-white/50">
                        Email
                      </p>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-sm sm:text-base font-medium text-white hover:text-mint transition-colors truncate block"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-mint hover:text-grey-900 text-xs font-medium text-white transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <span className="w-10 h-10 rounded-xl bg-white/10 text-mint flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/50">
                      Head Office
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white">
                      House-11 (2nd Floor), Block-E, Sector-1, Aftab Nagar Main Rd, Dhaka-1212
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-white/10 text-mint flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-white/50">
                        Phone
                      </p>
                      <a
                        href={`tel:${CONTACT_PHONE}`}
                        className="text-sm sm:text-base font-medium text-white hover:text-mint transition-colors truncate block"
                      >
                        {CONTACT_PHONE}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-mint hover:text-grey-900 text-xs font-medium text-white transition-colors cursor-pointer shrink-0"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <span className="w-10 h-10 rounded-xl bg-white/10 text-mint flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/50">
                      Response Time
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white">
                      Under 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Light "What Happens Next" Card */}
            <div className="bg-[#F6F5F2] border border-black/[0.08] rounded-3xl lg:rounded-[2rem] p-6 sm:p-8 flex flex-col gap-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-grey-500 mb-1.5">
                  PROCESS
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-grey-900">
                  What happens next
                </h3>
              </div>

              <ol className="divide-y divide-black/[0.08] border-t border-black/[0.08]">
                {nextSteps.map((item) => (
                  <li key={item.step} className="py-4 flex items-start gap-3.5">
                    <span className="px-2.5 py-1 rounded-full bg-mint text-grey-900 text-[11px] font-mono font-semibold shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <p className="font-display text-sm sm:text-base font-semibold text-grey-900">
                        {item.title}
                      </p>
                      <p className="text-sm leading-relaxed text-grey-700 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <Link
                href="/services/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-grey-900 hover:text-grey-600 transition-colors pt-1"
              >
                Review our 5 service pillars
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
