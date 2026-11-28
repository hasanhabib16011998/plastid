"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-edge/70 bg-obsidian/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:h-20">
        {/* Left: Brand Mark */}
        <a
          href="#home"
          className="font-display flex items-center gap-2 text-lg font-bold tracking-tight text-ink transition-colors hover:text-accent sm:text-xl"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_hsl(110,75%,60%)]" />
          <span>{SITE_CONFIG.brandName}</span>
        </a>

        {/* Center: Desktop Nav Links */}
        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`relative flex items-center gap-2 text-sm font-medium transition-colors ${
                    isActive ? "text-ink" : "text-muted hover:text-accent"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-accent transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: CTA Button */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            className="btn-accent inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm"
          >
            Book a Quick Audit
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-edge bg-surface/70 text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </nav>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Slide-Over Drawer (matches starter template glass drawer) */}
      <div
        className={`fixed top-0 right-0 z-50 flex h-screen w-[80%] max-w-xs flex-col justify-between border-l border-edge bg-surface/90 p-8 pt-20 backdrop-blur-2xl transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-edge text-ink hover:border-accent hover:text-accent"
        >
          <X className="h-5 w-5" />
        </button>

        <ul className="flex flex-col gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex items-center gap-3 text-base font-semibold transition-colors ${
                    isActive ? "text-accent" : "text-ink hover:text-accent"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full bg-accent transition-opacity ${
                      isActive ? "opacity-100" : "opacity-25"
                    }`}
                  />
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-3">
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="btn-accent inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm"
          >
            Book a Quick Audit
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-edge px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Quick Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
