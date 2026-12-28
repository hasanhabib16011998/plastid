"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Loader2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { CONTACT_OPTIONS, SITE_CONFIG } from "@/data/portfolio";

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
}

export default function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState<string>(
    selectedService || CONTACT_OPTIONS[0]
  );
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, service, details }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Something went wrong. Please try WhatsApp or email directly."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Message sent! I will get back to you within 24 hours."
      );
      setName("");
      setContact("");
      setDetails("");
    } catch {
      setStatus("error");
      setFeedback(
        "Network error. Please reach out via WhatsApp or email directly."
      );
    }
  };

  const profiles = [
    { label: "LinkedIn", href: SITE_CONFIG.socials.linkedin },
    { label: "GitHub", href: SITE_CONFIG.socials.github },
    { label: "Upwork", href: SITE_CONFIG.socials.upwork },
    { label: "Fiverr", href: SITE_CONFIG.socials.fiverr },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="blob-ambient absolute right-0 bottom-0 h-80 w-80 opacity-20" />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Section 1: Header */}
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Contact Me
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
            Let&apos;s Build, Harden, or{" "}
            <span className="text-accent">Scale Your System.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Have a project in mind, a server bottleneck to fix, or want a quick look at your website&apos;s tracking and performance? Send a message below—I respond within 24 hours.
          </p>
        </div>

        {/* 2-Column Layout matching starter template preview.png */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Section 2: Interactive Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="card-flat flex flex-col gap-4 rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold text-ink"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or company"
                className="w-full rounded-2xl border border-edge bg-obsidian/80 px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-reach"
                className="mb-1.5 block text-xs font-semibold text-ink"
              >
                Email or WhatsApp Number
              </label>
              <input
                id="contact-reach"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="you@company.com or +8801..."
                className="w-full rounded-2xl border border-edge bg-obsidian/80 px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-service"
                className="mb-1.5 block text-xs font-semibold text-ink"
              >
                What do you need help with?
              </label>
              <select
                id="contact-service"
                value={service}
                onChange={(e) => {
                  setService(e.target.value);
                  onServiceChange(e.target.value);
                }}
                className="w-full rounded-2xl border border-edge bg-obsidian/90 px-4 py-3.5 text-sm text-ink transition-colors focus:border-accent focus:outline-none"
              >
                {CONTACT_OPTIONS.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-obsidian text-ink"
                  >
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-details"
                className="mb-1.5 block text-xs font-semibold text-ink"
              >
                Project Details / Website URL
              </label>
              <textarea
                id="contact-details"
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share your website URL, current stack, bottleneck, or timeline..."
                className="w-full resize-none rounded-2xl border border-edge bg-obsidian/80 px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
              />
            </div>

            {status === "success" && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-accent/40 bg-accent/10 p-3.5 text-xs text-ink sm:text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "error" && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-200 sm:text-sm">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-glow mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm disabled:opacity-60 sm:text-base"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  Send Message
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Section 3: Direct Contact & Profiles Card */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* WhatsApp Card */}
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface group flex items-center justify-between gap-4 rounded-3xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/15 text-accent">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    WhatsApp Direct Chat
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    Fastest response for sprints &amp; audits
                  </p>
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-edge bg-obsidian text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-dark-ink">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="card-flat group flex items-center justify-between gap-4 rounded-3xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    Email
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{SITE_CONFIG.email}</p>
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-edge bg-obsidian text-ink transition-colors group-hover:border-accent group-hover:text-accent">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            {/* Location Card */}
            <div className="card-flat flex items-center gap-4 rounded-3xl p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-ink">
                  Location
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  {SITE_CONFIG.locationShort}
                </p>
              </div>
            </div>

            {/* Profiles Card */}
            <div className="card-flat rounded-3xl p-5">
              <p className="font-display text-xs font-bold tracking-wider text-accent uppercase">
                Verified Profiles
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {profiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-2xl border border-edge bg-obsidian/80 px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>{profile.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-accent" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
