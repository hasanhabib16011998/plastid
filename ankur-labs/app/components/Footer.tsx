"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

const footerColumns = [
  [
    { label: "Services", href: "/services/" },
    { label: "Work", href: "/work/" },
    { label: "About", href: "/about/" },
    { label: "Industries", href: "/industries/" },
    { label: "Careers", href: "/careers/" },
  ],
  [
    { label: "Next.js Growth & AI-SEO", href: "/services/#pillar-01" },
    { label: "Headless Architecture", href: "/services/#pillar-02" },
    { label: "Production Rescue", href: "/services/#pillar-03" },
    { label: "Cloud & DevOps", href: "/services/#pillar-04" },
    { label: "Enterprise Systems", href: "/services/#pillar-05" },
  ],
  [
    { label: "Blog & Resources", href: "/blog/" },
    { label: "Dhaka", href: "/contact/" },
    { label: "Remote Worldwide", href: "/contact/" },
    { label: "Contact", href: "/contact/" },
  ],
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
        <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.5H7.7v3.2h2.7V21h3.1z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-2.5 h-2.5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#EFEEEC] px-2.5 sm:px-3 pb-2.5 sm:pb-3 pt-4">
      <div className="bg-[#0B0B0B] text-white rounded-3xl lg:rounded-[2rem] px-5 sm:px-8 lg:px-10 pt-10 sm:pt-12 lg:pt-14 pb-6 sm:pb-8 overflow-hidden">
        {/* Top Section: Newsletter + 3 Link Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Left: Newsletter & Social Pills */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-white mb-4">
              Stay updated with Ankur Labs news
            </h2>

            <form
              onSubmit={handleSubmit}
              className="w-full max-w-md flex items-center bg-[#232323] rounded-full p-1.5 pl-5 border border-white/5 focus-within:border-white/20 transition-colors"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder={
                  submitted ? "Thanks — you're subscribed!" : "Your Email Address"
                }
                aria-label="Your Email Address"
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/45 outline-none pr-3 min-w-0"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-mint text-grey-900 flex items-center justify-center shrink-0 hover:bg-white transition-colors duration-200 cursor-pointer"
              >
                {submitted ? (
                  <Check className="w-4 h-4 stroke-[2.2]" />
                ) : (
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                )}
              </button>
            </form>

            {/* Compact White Social Pill Badges */}
            <div className="flex flex-wrap items-center gap-1.5 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex items-center gap-1 bg-white text-grey-900 rounded-full px-2.5 py-1 hover:bg-mint transition-colors duration-200"
                >
                  {social.icon}
                  <ArrowUpRight className="w-2.5 h-2.5 stroke-[2.2]" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: 3 Navigation Columns with Vertical Hairline Dividers */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-6">
            {footerColumns.map((column, colIdx) => (
              <ul
                key={colIdx}
                className="flex flex-col gap-2 sm:border-l sm:border-white/15 sm:pl-5"
              >
                {column.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm sm:text-[15px] font-medium text-white/95 hover:text-mint transition-colors duration-200 leading-snug inline-block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Giant Edge-to-Edge Brand Wordmark */}
        <div className="mt-16 sm:mt-24 lg:mt-28 mb-6 sm:mb-8 select-none">
          <svg
            viewBox="0 0 1200 170"
            className="w-full h-auto block fill-white"
            role="img"
            aria-label="Ankur Labs"
          >
            <text
              x="0"
              y="142"
              textLength="1132"
              lengthAdjust="spacingAndGlyphs"
              fontFamily="var(--font-michroma), sans-serif"
              fontWeight="400"
              fontSize="138"
              letterSpacing="-2"
            >
              Ankur Labs
            </text>
            <g transform="translate(1150, 26)">
              <circle
                cx="22"
                cy="22"
                r="19"
                fill="none"
                stroke="white"
                strokeWidth="3.5"
              />
              <text
                x="22"
                y="29"
                textAnchor="middle"
                fontFamily="var(--font-michroma), sans-serif"
                fontWeight="400"
                fontSize="20"
                fill="white"
              >
                R
              </text>
            </g>
          </svg>
        </div>

        {/* Bottom Legal & Credit Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 text-[11px] text-white/50">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>© 2026 Ankur Labs. All rights reserved</span>
            <span aria-hidden="true">•</span>
            <span>Full-Stack Infrastructure &amp; Growth Engineering</span>
            <span aria-hidden="true">•</span>
            <Link
              href="/privacy-policy/"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">•</span>
            <Link
              href="/terms/"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>

          <span className="shrink-0">Engineered by Ankur Labs</span>
        </div>
      </div>
    </footer>
  );
}
