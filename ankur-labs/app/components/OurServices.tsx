"use client";

import { useState } from "react";
import Link from "next/link";
import PrimaryButton from "./ui/PrimaryButton";
import { ArrowUpRight } from "lucide-react";

interface Service {
    id: number;
    name: string;
    href: string;
    image: string;
}

const services: Service[] = [
    {
        id: 1,
        name: "Next.js Growth & AI-SEO Engine",
        href: "/services/#pillar-01",
        image: "/services/pillar-01-seo.jpg",
    },
    {
        id: 2,
        name: "Multi-Brand Headless Web Architecture",
        href: "/services/#pillar-02",
        image: "/services/pillar-02-headless.jpg",
    },
    {
        id: 3,
        name: "Vibe-Code to Production Rescue",
        href: "/services/#pillar-03",
        image: "/services/pillar-03-rescue.jpg",
    },
    {
        id: 4,
        name: "Managed Cloud, DevOps & Payment Gateways",
        href: "/services/#pillar-04",
        image: "/services/pillar-04-devops.jpg",
    },
    {
        id: 5,
        name: "Custom Enterprise Software & Modular Systems",
        href: "/services/#pillar-05",
        image: "/services/pillar-05-enterprise.jpg",
    },
];

export default function OurServices() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>, id: number) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
        setHoveredId(id);
    };

    return (
        <section className="py-10 lg:py-20 px-4 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
                    <div className="w-full md:w-[2/3]">
                        <h2 className="text-[50px] lg:text-[75px] font-medium tracking-tight leading-none flex items-center">
                            Our
                            <span className="inline-flex items-center">
                                <span className="inline-block w-12 h-12 md:w-16 md:h-16 lg:w-18 lg:h-18 rounded-lg overflow-hidden mx-3">
                                    <div
                                        style={{ backgroundImage: "url(/services/header.webp)" }}
                                        className="w-full h-full bg-cover bg-center" />

                                </span>
                                Services
                            </span>
                        </h2>
                    </div>

                    <div className="hidden w-full md:w-[1/3] md:flex items-center justify-start md:justify-end">
                        <PrimaryButton label="View All Services" url="/services/" />
                    </div>
                </div>

                <div className="w-full h-px bg-gray-400 mb-0 hidden md:block"></div>

                <div className="hidden md:grid grid-cols-2 gap-x-10 mt-8">
                    {services.map((service, index) => (
                        <Link
                            key={service.id}
                            href={service.href}
                            className="group relative overflow-hidden transition-all duration-300 rounded-full"
                            style={{ padding: "1rem 1.5rem" }}
                            onMouseEnter={(e) => handleMouseMove(e, service.id)}
                            onMouseMove={(e) => handleMouseMove(e, service.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            <div className={`absolute inset-0 z-0 transition-opacity duration-500 ${hoveredId === service.id ? "opacity-100" : "opacity-0"}`}>
                                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${service.image})` }}></div>
                                <div className="absolute inset-0 bg-gray-900/40"></div>
                            </div>

                            {index < services.length - 1 && (
                                <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-400" />
                            )}

                            <div className="relative z-10 flex items-center gap-3">
                                <div className={`overflow-hidden shrink-0 transition-all duration-500 ${hoveredId === service.id ? "w-8 opacity-100" : "w-0 opacity-0"}`}>
                                    <ArrowUpRight color="white" className={`transition-transform duration-500 w-7 h-7 ${hoveredId === service.id ? "translate-y-0" : "translate-y-full"}`} />
                                </div>

                                <span className={`text-xl md:text-2xl lg:text-[28px] leading-tight font-medium transition-colors duration-300 ${hoveredId === service.id ? "text-white" : "text-gray-900"}`}>
                                    {service.name}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="md:hidden flex flex-col">
                    {services.map((service, index) => (
                        <div key={service.id}>
                            <Link
                                href={service.href}
                                className="flex items-center gap-4 py-4 group"
                            >
                                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${service.image})` }}></div>
                                </div>
                                <span className="text-2xl font-medium text-gray-900 group-hover:text-grey-600 transition-colors leading-tight">
                                    {service.name}
                                </span>

                            </Link>

                            {index < services.length - 1 && (
                                <div className="w-full h-px bg-gray-400"/>
                            )}
                        </div>
                    ))}

                    <div className="flex items-center justify-center">
                        <PrimaryButton label="View All Services" url="/services/"/>
                    </div>
                </div>



            </div>
        </section>
    )
}