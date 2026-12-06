"use client";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChartLine, Search, SearchIcon, TrendingUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

const works = [
    { id: 1, name: "E-Commerce & Retail", title: "Sub-second storefronts & zero-drop checkouts", image: "/industries/industry-01.jpg", badge: "D2C & Retail", timeline: "01", bg: "bg-mint" },
    { id: 2, name: "SaaS & Tech Startups", title: "Production hardening & scalable cloud architecture", image: "/industries/industry-02.jpg", badge: "SaaS & Product", timeline: "02", bg: "bg-teal-300" },
    { id: 3, name: "Digital & Creative Agencies", title: "Silent backend, tracking & DevOps execution", image: "/industries/industry-03.jpg", badge: "Agency Partner", timeline: "03", bg: "bg-purple-300" },
    { id: 4, name: "Real Estate & Property Development", title: "High-speed property portals & lead attribution", image: "/industries/industry-04.jpg", badge: "PropTech", timeline: "04", bg: "bg-orange-300" },
    { id: 5, name: "Construction & Engineering", title: "Project operations & procurement dashboards", image: "/industries/industry-05.jpg", badge: "Engineering", timeline: "05", bg: "bg-blue-300" },
    { id: 6, name: "Interior Design & Architecture", title: "Editorial headless sites with instant CDN media", image: "/hero-images/hero-2.webp", badge: "Architecture", timeline: "06", bg: "bg-pink-300" },
    { id: 7, name: "Healthcare & Clinics", title: "Secure patient booking & compliant web systems", image: "/work-images/work-2.jpg", badge: "HealthTech", timeline: "07", bg: "bg-mint" },
    { id: 8, name: "Manufacturing & Supply Chain", title: "Inventory, ERP & production telemetry platforms", image: "/services/pillar-04-devops.jpg", badge: "Supply Chain", timeline: "08", bg: "bg-teal-300" },
    { id: 9, name: "Logistics & Fleet Operations", title: "Real-time fleet tracking & dispatch portals", image: "/hero-images/hero-3.webp", badge: "Logistics", timeline: "09", bg: "bg-orange-300" },
    { id: 10, name: "Education & EdTech", title: "High-concurrency learning & enrollment platforms", image: "/services/pillar-02-headless.jpg", badge: "EdTech", timeline: "10", bg: "bg-purple-300" },
    { id: 11, name: "Media, Publishing & Content Platforms", title: "Multi-brand headless CMS & AI-SEO discovery", image: "/work-images/work-3.jpg", badge: "Publishing", timeline: "11", bg: "bg-blue-300" },
    { id: 12, name: "Fintech & Digital Payments", title: "Idempotent payment webhooks & real-time alerts", image: "/services/pillar-01-seo.jpg", badge: "Fintech", timeline: "12", bg: "bg-mint" },
    { id: 13, name: "Hospitality & Travel", title: "Direct booking engines & server-side attribution", image: "/work-images/work-1.jpg", badge: "Hospitality", timeline: "13", bg: "bg-pink-300" },
    { id: 14, name: "Consumer Goods & Lifestyle Brands", title: "Multi-brand D2C ecosystems at lower cloud cost", image: "/work-images/work-4.jpg", badge: "Lifestyle", timeline: "14", bg: "bg-orange-300" },
    { id: 15, name: "IoT & Smart Hardware", title: "MQTT telemetry pipelines & live hardware dashboards", image: "/services/pillar-03-rescue.jpg", badge: "IoT & Hardware", timeline: "15", bg: "bg-teal-300" },
    { id: 16, name: "Professional & B2B Services", title: "Custom client portals, billing & AI search visibility", image: "/services/pillar-05-enterprise.jpg", badge: "B2B Services", timeline: "16", bg: "bg-purple-300" },
];

export default function FeaturedWork() {
    const containerRef = useRef<HTMLDivElement>(null);
    const leftColumnRef = useRef<HTMLDivElement>(null);
    const rightColumnRef = useRef<HTMLDivElement>(null);
    const namesRef = useRef<HTMLDivElement>(null);
    const imagesRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);

    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    useEffect(() => {
        if (cursorRef.current) {
            gsap.to(cursorRef.current, {
                x: mousePos.x,
                y: mousePos.y,
                duration: 0.1,
                ease: "power2.out",
            })
        }
    }, [mousePos]);

    const mobileCardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mm = gsap.matchMedia();

        const pinConfig = {
            start: "top 12px",
            pin: true,
            anticipatePin: 1,
            scrub: 1,
            invalidateOnRefresh: true,
        };

        mm.add("(min-width: 1024px)", () => {
            const container = containerRef.current;
            const names = namesRef.current;
            const images = imagesRef.current;
            if (!container || !names || !images) return;

            const getImagesScroll = () => Math.max(0, images.offsetHeight - container.offsetHeight);
            const getNamesScroll = () => Math.max(0, names.offsetHeight - container.offsetHeight * 0.45);

            const tl = gsap.timeline({
                scrollTrigger: {
                    ...pinConfig,
                    trigger: container,
                    end: () => `+=${getImagesScroll()}`,
                },
            });

            tl.to(images, { y: () => -getImagesScroll(), ease: "none" }, 0);
            tl.to(names, { y: () => -getNamesScroll(), ease: "none" }, 0);
        });

        mm.add("(max-width: 1023px)", () => {
            const container = containerRef.current;
            const mobileCards = mobileCardsRef.current;
            if (!container || !mobileCards) return;

            const getScrollDistance = () => Math.max(0, mobileCards.offsetHeight - container.offsetHeight);

            const tl = gsap.timeline({
                scrollTrigger: {
                    ...pinConfig,
                    trigger: container,
                    end: () => `+=${getScrollDistance()}`,
                }
            });

            tl.to(mobileCards, { y: () => -getScrollDistance(), ease: "none" }, 0);
        });

        return () => mm.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            id='featured-work'
            className="relative bg-black w-full h-[calc(100svh-24px)] lg:h-[calc(100vh-24px)] overflow-hidden rounded-4xl lg:rounded-[3rem]">
            <div
                ref={cursorRef}
                className={`fixed top-0 w-48 h-48 bg-white rounded-full z-100 pointer-events-none hidden lg:flex items-center justify-center text-black mix-blend-difference transition-opacity duration-300 ${hoveredIndex !== null ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
                style={{ left: -100, top: -100 }}
            >
                <ArrowUpRight size={60} className='text-black mix-blend-normal' />
            </div>

            <div className="flex flex-col lg:flex-row h-full mx-auto px-6 lg:px-12 lg:gap-10">
                <div
                    ref={leftColumnRef}
                    className="hidden lg:flex flex-col w-1/2 h-full justify-center">
                    <div className="mb-8">
                        <div className="text-white text-[22px] font-medium mb-2">Industries</div>
                    </div>
                    <div className="relative h-[45vh] overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1/4 bg-linear-to-b from-black to-transparent z-20 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-full h-1/4 bg-linear-to-t from-black to-transparent z-20 pointer-events-none"></div>

                        <div ref={namesRef} className="flex flex-col gap-4 py-[12vh]">
                            {works.map((work, index) => (
                                <div
                                    key={`${work.id}-${index}`}
                                    className={`flex items-baseline gap-4 transition-all duration-500 transform text-white ${hoveredIndex === index ? "translate-x-2" : ""}`}>
                                    <h3 className='text-2xl lg:text-[40px] xl:text-[48px] font-semibold leading-[1.08] cursor-default'>
                                        {work.name}
                                    </h3>
                                    <span className="text-sm font-mono text-white/60 shrink-0">[{work.timeline}]</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div
                    ref={rightColumnRef}
                    className="hidden lg:block w-1/2 h-full relative">

                    <div ref={imagesRef} className="flex flex-col gap-7 py-[12vh]">
                        {works.map((work, index) => (
                            <div
                                key={`${work.id}-${index}-img`}
                                className="w-full relative aspect-6/4 mx-auto group cursor-none overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <img src={work.image} alt={work.name} className='w-full h-full object-cover' />
                                {/* Eclipse Overlay (Circular Clip-Path) */}
                                <div
                                    className={`absolute inset-0 ${work.bg} z-30 transition-all duration-500 ease-out flex flex-col p-10 overflow-hidden pointer-events-none`}
                                    style={{
                                        clipPath: hoveredIndex === index
                                            ? "circle(150% at 50% 100%)"
                                            : "circle(0% at 50% 100%)"
                                    }}
                                >
                                    <div className={`transition-opacity duration-300 delay-150 ${hoveredIndex === index ? "opacity-100" : "opacity-0"}`}>
                                        <h4 className="text-3xl xl:text-4xl font-medium text-black leading-tight">{work.title}</h4>
                                    </div>
                                    <div className={`mt-auto flex justify-end transition-opacity duration-300 delay-150 ${hoveredIndex === index ? "opacity-100" : "opacity-0"}`}>
                                        <span className="px-6 py-2 bg-white/20 rounded-full text-lg font-medium text-black tracking-tighter flex gap-2 items-center">
                                            <Search className="w-4 h-4" /> {work.badge} <TrendingUp className="w-4 h-4" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:hidden flex-1 overflow-hidden relative">
                    <div ref={mobileCardsRef} className="flex flex-col gap-4 pb-20 pt-10">
                        <div className="lg:hidden">
                            <h2 className="text-white text-[20px] font-medium">
                                Industries
                            </h2>
                        </div>
                        {works.map((work) => (
                            <div key={work.id} className="relative aspect-6/5 w-full rounded-2xl overflow-hidden shadow-2xl ">
                                <img src={work.image} alt="" className='absolute inset-0 w-full h-full object-cover'/>
                                <div className="absolute inset-0 bg-black/20">

                                </div>

                                <div className="absolute top-6 right-6">
                                    <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md border border-white/10 rounded-full text-white text-xs font-medium flex items-center gap-2">
                                        <SearchIcon size={10}/> {work.badge} <ChartLine size={10}/>
                                    </span>
                                </div>
                                
                                <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                                    <div className="flex flex-col gap-1">
                                        <p className="text-base font-mono">
                                            [{work.timeline}]
                                        </p>
                                        <h3 className="text-3xl font-semibold leading-tight tracking">
                                            {work.name}
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )

}
