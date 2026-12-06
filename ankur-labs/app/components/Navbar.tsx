"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Logo from "@/components/Logo";

interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  previewImage?: string;
}

const navItems: NavItem[] = [
  {
    label: "Services",
    href: "/services/",
    previewImage: "/services/pillar-01-seo.jpg",
    children: [
      { label: "Next.js Growth & AI-SEO Engine", href: "/services/#pillar-01", previewImage: "/services/pillar-01-seo.jpg" },
      { label: "Multi-Brand Headless Web Architecture", href: "/services/#pillar-02", previewImage: "/services/pillar-02-headless.jpg" },
      { label: "Vibe-Code to Production Rescue", href: "/services/#pillar-03", previewImage: "/services/pillar-03-rescue.jpg" },
      { label: "Managed Cloud, DevOps & Payment Gateways", href: "/services/#pillar-04", previewImage: "/services/pillar-04-devops.jpg" },
      { label: "Custom Enterprise Software & Modular Systems", href: "/services/#pillar-05", previewImage: "/services/pillar-05-enterprise.jpg" },
    ],
  },
  {
    label: "Industries",
    href: "/industries/",
    previewImage: "/work-images/work-4.jpg",
    children: [
      { label: "B2B Marketing", href: "#", previewImage: "/work-images/work-3.jpg" },
    ],
  },
  {
    label: "International",
    href: "/international/",
    previewImage: "/work-images/work-2.jpg",
    children: [
      { label: "US Digital PR", href: "#", previewImage: "/work-images/work-2.jpg" },
      { label: "Spain Digital PR", href: "#", previewImage: "/work-images/work-1.jpg" },
      { label: "Germany Digital PR", href: "#", previewImage: "/work-images/work-3.jpg" },
      { label: "Netherlands Digital PR", href: "#", previewImage: "/work-images/work-4.jpg" },
    ],
  },
  {
    label: "About",
    href: "/about/",
    previewImage: "/work-images/work-1.jpg",
    children: [
      { label: "About Us", href: "#", previewImage: "/work-images/work-2.jpg" },
      { label: "Meet The Risers", href: "#", previewImage: "/work-images/work-1.jpg" },
      { label: "Culture", href: "#", previewImage: "/work-images/work-4.jpg" },
      { label: "Testimonials", href: "#", previewImage: "/work-images/work-3.jpg" },
    ],
  },
  { label: "Work", href: "/work/" },
  { label: "Careers", href: "/careers/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
]

export default function Navbar({ lightSurface = false }: { lightSurface?: boolean }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [hoveredSubItem, setHoveredSubItem] = useState<NavItem | null>(null);
  const [hideHeader, setHideHeader] = useState(false);
  const [hideAnnouncement, setHideAnnouncement] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);

  const hoverBgRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const previousScrollYRef = useRef(0);

  useEffect(() => {
    previousScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const scrollY = Math.max(0, window.scrollY);
      const previousScrollY = previousScrollYRef.current;
      const delta = scrollY - previousScrollY;

      setIsAtTop(scrollY < 20);
      setHideAnnouncement(scrollY > 20);

      if (scrollY > 100) {
        if (delta > 5) {
          setHideHeader(true);
          previousScrollYRef.current = scrollY;
        } else if (delta < -5) {
          setHideHeader(false);
          previousScrollYRef.current = scrollY;
        }
      } else {
        setHideHeader(false);
        previousScrollYRef.current = scrollY;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu]);

  const closeMobileMenu = () => {
    setMobileMenu(false);
    setExpandedMobileItem(null);
  };

  const handleNavHover = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const navContainer = target.closest(".nav-items-container");

    if (navContainer && hoverBgRef.current) {
      const containerRect = (navContainer as HTMLElement).getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();

      gsap.to(hoverBgRef.current, {
        left: targetRect.left - containerRect.left,
        width: targetRect.width,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  const handleNavLeave = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      if (!activeSubmenu) {
        if (hoverBgRef.current) {
          gsap.to(hoverBgRef.current, { opacity: 0, duration: 0.2 });
        }
        setActiveSubmenu(null);
        setHoveredSubItem(null);
      }
    }, 150);
  };

  const pinHoverBg = (label: string) => {
    const navContainer = document.querySelector(".nav-items-container");
    const target = Array.from(document.querySelectorAll(".nav-item-link")).find(
      (el) => el.textContent?.trim().includes(label)
    );

    if (navContainer && target && hoverBgRef.current) {
      const containerRect = navContainer.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();

      gsap.to(hoverBgRef.current, {
        left: targetRect.left - containerRect.left,
        width: targetRect.width,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out"
      })
    }
  };

  const handleSubmenuEnter = (item: NavItem) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveSubmenu(item.label);
    pinHoverBg(item.label);
    if (!hoveredSubItem && item.children) {
      setHoveredSubItem(item.children[0]);
    }
  };

  const handleSubmenuLeave = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null);
      setHoveredSubItem(null);
      if (hoverBgRef.current) {
        gsap.to(hoverBgRef.current, { opacity: 0, duration: 0.2 });
      }
    }, 150);

  };

  return (
    <>
      <div
        className={`pt-2.5 px-2.5 w-full transition-all duration-500 ${mobileMenu ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"} ${hideAnnouncement ? "h-0 overflow-hidden py-0" : ""}`}
      >
        <Link
          href="/multi-channel-search-report-2026/"
          className="group flex justify-center z-60 relative items-center text-xs w-full py-2 px-5 text-balance text-center tracking-tight leading-none font-semibold rounded-2xl transition transition-rounded lg:text-sm text-grey-900 bg-mint"
        >
          <span className="block mt-0.5 lg:hidden">
            🚨 The Category Leaderboard - Live Now
          </span>
          <span className="relative overflow-hidden mt-0.5 hidden lg:block">
            <span className="transition inline-block pointer-fine:group-hover:-translate-y-6">
              🚨 The Category Leaderboard - Live Now
            </span>
            <span className="transition absolute top-0 left-0 translate-y-6 pointer-fine:group-hover:translate-y-0">
              🚨 The Category Leaderboard - Live Now
            </span>
          </span>
        </Link>
      </div>

      <div
        className={`w-full fixed left-0 z-50 flex transition-all duration-700 h-18 lg:h-20 ${hideHeader ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"} ${mobileMenu ? "bg-transparent" : ""} px-[0.62rem] ${isAtTop ? "top-12 lg:top-14 pt-0" : "top-0 pt-2.5"}`}
        onMouseLeave={handleNavLeave}
      >
        <div className={`absolute inset-0 transition-all duration-500 ${isAtTop ? "bg-transparent" : "bg-white/70 backdrop-blur-sm lg:mx-4 z-90"} ${hideAnnouncement || !isAtTop ? "lg:rounded-full lg:top-2.5" : "lg:top-2.5"}`} />

        <div className={`relative w-full flex items-center justify-between px-5 lg:px-8 transition-opacity duration-300 ${mobileMenu ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
          <Link
            href="/"
            aria-label="Ankur Labs"
            className="w-24 sm:w-28 lg:w-32 inline-flex items-center z-100 transition-colors duration-300"
          >
            <Logo variant={isAtTop && !lightSurface ? "light" : "dark"} />
          </Link>

          <nav className="hidden lg:flex items-center gap-x-1 nav-items-container relative">
            <div
              ref={hoverBgRef}
              className="absolute top-1/2 -translate-y-1/2 h-full bg-white rounded-full pointer-events-none z-95 opacity-0"/>
              {navItems.map((item) => (
                <div key={item.label} className="relative" onMouseEnter={(e) => {
                  handleNavHover(e);
                  if (item.children) {
                    handleSubmenuEnter(item);
                  } else {
                    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
                    setActiveSubmenu(null);
                    setHoveredSubItem(null);
                  }
                }}>

                  <Link href={item.href} className={`nav-item-link relative z-100 px-4 py-1 flex items-center gap-1 font-medium transition-all duration-200 ease-in-out ${isAtTop && !lightSurface ? "text-white hover:text-gray-900 group rounded-full" : "text-gray-900 rounded-full"} ${item.children && activeSubmenu === item.label && "text-gray-900!"}`}>
                    {item.label} {item.children && <Plus className="w-3.5 h-3.5" />}
                    {item.label === "Work" && <span className="text-[8px] px-1 py-0.5 rounded-full bg-mint text-gray-900 absolute -top-2 group-hover:-top-4 right-0.5 transition-all duration-200 ease-in-out ">25</span>}
                  </Link>

                  {item.children && activeSubmenu === item.label && (
                    <div
                      className="fixed left-0 right-0 top-0 h-screen pointer-events-none z-40"
                      onMouseEnter={() => handleSubmenuEnter(item)}
                    >
                      <div
                        className="absolute inset-0 bg-black/10 backdrop-blur-md pointer-events-auto"
                        onClick={handleSubmenuLeave}
                      ></div>
                      <div
                        className={`absolute ${isAtTop ? "top-20 lg:top-30" : "top-20 lg:top-24"} left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl p-6 pointer-events-auto flex gap-6 overflow-hidden w-max items-center`}
                        onMouseEnter={() => handleSubmenuEnter(item)}
                        onMouseLeave={handleSubmenuLeave}
                      >
                        <div className="flex flex-col">
                          <span className="text-gray-500 text-sm font-medium mb-6 uppercase tracking-wider">
                            {item.label === "Services" ? "Core Services" : `Explore ${item.label}`}
                          </span>

                          <div className={`grid ${item.children.length <= 5 ? "grid-cols-1" : "grid-cols-2"} gap-x-12 gap-y-1.5`}>
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                href={child.href}
                                className="group block py-px relative overflow-hidden"
                                onMouseEnter={() => setHoveredSubItem(child)}
                              >
                                <div className="relative h-7 overflow-hidden pr-8">
                                  <span className="block transition-transform duration-500 group-hover:-translate-y-full text-xl font-semibold text-grey-900 whitespace-nowrap leading-tight">
                                    {child.label}
                                  </span>
                                  <span className="absolute top-full left-0 block transition-transform duration-500 group-hover:-translate-y-full text-xl font-semibold text-grey-900 whitespace-nowrap leading-tight">
                                    {child.label}
                                  </span>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="relative w-[250px] h-[250px] rounded-2xl overflow-hidden bg-gray-900 shrink-0">
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={hoveredSubItem?.previewImage || item.previewImage}
                              src={hoveredSubItem?.previewImage || item.previewImage}
                              alt=""
                              initial={{ opacity: 0, scale: 1.05 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              transition={{ duration: 0.3, ease: "easeOut" }}
                              className="absolute inset-0 w-full h-full object-cover"
                            >

                            </motion.img>
                          </AnimatePresence>

                          {item.label === "Services" && <div className="absolute inset-0 flex items-end justify-start p-6 bg-gradient-to-t from-black/40 to-transparent">
                            <Link
                              href={item.href}
                              className="bg-black text-white px-6 py-3 rounded-full hover:rounded-md text-sm font-semibold flex items-center gap-3 transition-all group/btn"
                            >
                              View All Services <ArrowRight className="w-4 h-4 -rotate-45 group-hover/btn:rotate-0 transition-transform" />
                            </Link>
                          </div>
                          }
                        </div>

                      </div>
                    </div>
                  )}

                </div>
              ))}
          </nav>

          <Link
            href="/contact/"
            className={`group hidden lg:inline-flex items-center gap-x-2 px-6 py-3 rounded-full font-medium text-sm transition-all duration-500 hover:rounded-lg z-100 ${isAtTop && !lightSurface ? "text-grey-900 bg-white" : "text-white bg-grey-900"} transition-transform duration-300 ease-in-out`}
          >
            <span className="relative overflow-hidden">
              <span className="transition inline-flex items-center gap-1 group-hover:-translate-y-6">Get in touch <ArrowUpRight className="w-3.5 h-3.5" /></span>
              <span className="absolute top-0 left-0 inline-flex items-center gap-1 translate-y-6 group-hover:translate-y-0 transition">Get in touch <ArrowUpRight className="w-3.5 h-3.5" /></span>
            </span>
          </Link>

          <button
            onClick={() => {
              setMobileMenu(!mobileMenu);
              setExpandedMobileItem(null);
            }}
            className={`lg:hidden inline-flex items-center justify-center w-12 h-8 z-100 cursor-pointer transition-colors duration-300 ${isAtTop && !lightSurface ? "text-white" : "text-grey-900"}`}
            aria-label="Toggle menu"
            aria-expanded={mobileMenu}
          >
            <div className="flex w-5 h-2 flex-col items-start justify-between">
              <div
                className={`w-full h-px bg-current transition-transform duration-300 ${
                  mobileMenu ? "rotate-45 translate-y-[3.5px]" : ""
                }`}
              />
              <div
                className={`w-full h-px bg-current transition-transform duration-300 ${
                  mobileMenu ? "-rotate-45 -translate-y-[3.5px]" : ""
                }`}
              />
            </div>
          </button>

        </div>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-110 lg:hidden p-2 bg-black/30 backdrop-blur-md"
            onClick={closeMobileMenu}
          >
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full bg-grey-900/95 rounded-3xl p-5 flex flex-col justify-between overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar: Logo + Close button */}
              <div className="flex items-center justify-between pb-5">
                <Link
                  href="/"
                  onClick={closeMobileMenu}
                  aria-label="Ankur Labs"
                  className="w-28 inline-flex text-white"
                >
                  <Logo />
                </Link>
                <button
                  onClick={closeMobileMenu}
                  aria-label="Close menu"
                  className="w-10 h-10 -mr-2 flex items-center justify-center text-white/90 hover:text-mint transition-colors duration-200 cursor-pointer"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M4 4L16 16M16 4L4 16" />
                  </svg>
                </button>
              </div>

              {/* Navigation items with hairline dividers & smooth accordion */}
              <nav className="flex-1 overflow-y-auto divide-y divide-white/15 border-y border-white/15">
                {navItems.map((item, idx) => {
                  const isExpanded = expandedMobileItem === item.label;

                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{
                        delay: 0.05 + idx * 0.04,
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {item.children ? (
                        <div>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobileItem(isExpanded ? null : item.label)
                            }
                            aria-expanded={isExpanded}
                            className="w-full py-4 flex items-center justify-between text-left group cursor-pointer"
                          >
                            <span
                              className={`text-2xl font-medium tracking-tight transition-colors duration-200 ${
                                isExpanded
                                  ? "text-mint"
                                  : "text-white group-hover:text-mint"
                              }`}
                            >
                              {item.label}
                            </span>
                            <span
                              className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 ${
                                isExpanded
                                  ? "border-mint text-mint rotate-180"
                                  : "border-white/25 text-white/80 group-hover:border-mint group-hover:text-mint"
                              }`}
                            >
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 12 12"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M2.5 4.5L6 8L9.5 4.5" />
                              </svg>
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.3,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <div className="pb-4 pl-1 flex flex-col gap-1">
                                  {item.children.map((child, childIdx) => (
                                    <motion.div
                                      key={child.label}
                                      initial={{ opacity: 0, x: -8 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{
                                        delay: childIdx * 0.03,
                                        duration: 0.2,
                                      }}
                                    >
                                      <Link
                                        href={child.href}
                                        onClick={closeMobileMenu}
                                        className="block py-1.5 text-base text-white/75 hover:text-mint hover:translate-x-1 transition-all duration-200"
                                      >
                                        {child.label}
                                      </Link>
                                    </motion.div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={closeMobileMenu}
                          className="py-4 flex items-center justify-between text-2xl font-medium tracking-tight text-white hover:text-mint transition-colors duration-200"
                        >
                          <span className="inline-flex items-center gap-2">
                            {item.label}
                            {item.label === "Work" && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-mint text-grey-900 font-semibold leading-none">
                                25
                              </span>
                            )}
                          </span>
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              {/* Bottom CTA button */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ delay: 0.2, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="pt-5"
              >
                <Link
                  href="/contact/"
                  onClick={closeMobileMenu}
                  className="group w-full py-3.5 px-6 rounded-full bg-white text-grey-900 font-medium text-sm flex items-center justify-center gap-2 hover:bg-mint transition-colors duration-300"
                >
                  <span>Get In Touch</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path d="M3 10L10 3M10 3H4.5M10 3V8.5" />
                  </svg>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
