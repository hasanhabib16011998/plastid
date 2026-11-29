"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { motion, AnimatePresence } from "framer-motion";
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
    previewImage: "/work-images/work-1.jpg",
    children: [
      { label: "Search & Growth Strategy", href: "#", previewImage: "/work-images/work-2.jpg" },
      { label: "Onsite SEO", href: "#", previewImage: "/work-images/work-3.jpg" },
      { label: "Content Experience", href: "#", previewImage: "/work-images/work-1.jpg" },
      { label: "B2B Marketing", href: "#", previewImage: "/work-images/work-4.jpg" },
      { label: "Digital PR", href: "#", previewImage: "/work-images/work-3.jpg" },
      { label: "Social Media & Campaigns", href: "#", previewImage: "/work-images/work-1.jpg" },
      { label: "Data & Insights", href: "#", previewImage: "/work-images/work-4.jpg" },
      { label: "Social SEO/Search", href: "#", previewImage: "/work-images/work-1.jpg" },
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

export default function Navbar() {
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

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const previousScrollY = (handleScroll as any).previousScrollY || 0;

      setIsAtTop(scrollY < 20);
      setHideAnnouncement(scrollY > 20);

      if (scrollY > 100) {
        if (scrollY > previousScrollY) {
          setHideHeader(true);
        } else {
          setHideHeader(false);
        }
      } else {
        setHideHeader(false);
      }

      (handleScroll as any).previousScrollY = scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenu && mobileMenuRef.current) {
      gsap.fromTo(mobileMenuRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    }
  }, [mobileMenu]);

  const closeMobileMenu = () => {
    if (mobileMenuRef.current) {
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setMobileMenu(false);
          setExpandedMobileItem(null);
        }
      });

    } else {
      setMobileMenu(false);
      setExpandedMobileItem(null);
    }
  }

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
        className={`w-full fixed top-0 left-0 z-50 flex transition-all duration-700 h-18 lg:h-20 ${hideHeader ? "-translate-y-full" : ""} ${mobileMenu ? "bg-transparent" : ""} px-[0.62rem] ${isAtTop ? "pt-20" : "pt-2.5"}`}
        onMouseLeave={handleNavLeave}
      >
        <div className={`absolute inset-0 transition-all duration-500 ${isAtTop ? "bg-transparent" : "bg-white/70 backdrop-blur-sm lg:mx-4 z-90"} ${hideAnnouncement || !isAtTop ? "lg:rounded-full lg:top-2.5" : "lg:top-2.5"}`} />

        <div className="relative w-full flex items-center justify-between px-4 lg:px-6">
          <Link
            href="/"
            aria-label="Ankur Labs"
            className="w-32 inline-flex md:w-40 z-100 text-black"
          >
            <Logo />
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

                  <Link href={item.href} className={`nav-item-link relative z-100 px-4 py-1 flex items-center font-medium transition-all duration-200 ease-in-out ${isAtTop ? "text-white hover:text-gray-900 group rounded-full" : "text-gray-900 rounded-full"} ${item.children && activeSubmenu === item.label && "text-gray-900!"}`}>
                    {item.label} {item.children && <i className="fa-sharp fa-regular fa-plus" />}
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

                          <div className={`grid ${item.children.length < 5 ? "grid-cols-1" : "grid-cols-2"} gap-x-12 gap-y-0.5`}>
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
                              View All Services <i className="fa-sharp fa-regular fa-arrow-right -rotate-45 group-hover/btn:rotate-0 transition-transform" />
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
            className={`group hidden lg:inline-flex items-center gap-x-2 px-6 py-3 rounded-full font-medium text-sm transition-all duration-500 hover:rounded-lg z-100 ${isAtTop ? "text-grey-900 bg-white" : "text-white bg-grey-900"} transition-transform duration-300 ease-in-out`}
          >
            <span className="relative overflow-hidden">
              <span className="transition inline-block group-hover:-translate-y-6">Get in touch <i className="fa-sharp fa-regular fa-arrow-up-right" /></span>
              <span className="absolute top-0 left-0 translate-y-6 group-hover:translate-y-0 transition">Get in touch <i className="fa-sharp fa-regular fa-arrow-up-right" /></span>
            </span>
          </Link>

          <button
            onClick={() => {
              setMobileMenu(!mobileMenu);
              setExpandedMobileItem(null);
            }}
            className={`lg:hidden inline-flex items-cenetr justify-center w-12 h-8 ${isAtTop ? "text-white" : "text-gray-900 z-100"}`}
            aria-label="Toggle menu"
          >
            <div className="flex w-5 h-2 flex-col items-start justify-between">
              <div
                className={`w-full h-px transition-transform duration-500 ${mobileMenu
                  ? `transform -rotate-45 translate-y-1 ${isAtTop ? "bg-white" : "bg-gray-900"}`
                  : "bg-current"
                  }`}
              />
              <div
                className={`w-full h-px transition-transform duration-500 ${mobileMenu
                  ? `transform -rotate-45 translate-y-1 ${isAtTop ? "bg-white" : "bg-gray-900"}`
                  : "bg-current"
                  }`}
              />
            </div>
          </button>

        </div>
      </div>

      {mobileMenu && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-50 lg:hidden p-1 backdrop-blur-sm"
          onClick={closeMobileMenu}
        >
          <div className="w-full h-full bg-grey-900/85 rounded-3xl p-4 flex flex-col" onClick={(e)=> e.stopPropagation()}>
          <div className="flex items-center justify-between mb-10">

          </div>
          </div>
        </div>
      )}
    </>
  )







}
