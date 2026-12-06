"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PrimaryButton from "./ui/PrimaryButton";

export default function AboutPreview() {
    return (
        <section className="py-10 px-4 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col-reverse lg:flex-row gap-6 lg:gap-12 justify-between items-start">
                    <div className="w-full flex lg:hidden flex-col md:flex-row gap-2">
                        <PrimaryButton url="/about/" label="Our Story" />

                        <Link href="/services/" className="group inline-flex items-center justify-center gap-x-2 px-6 py-3 rounded-full font-medium text-xm transition-all duration-300 bg-transparent text-gray-900 hover:rounded-lg hover:bg-gray-50">
                            <span className="relative overflow-hidden">
                                <span className="transition inline-flex items-center gap-1 group-hover:-translate-y-6">
                                    Our Services <ArrowUpRight className="w-3.5 h-3.5" />
                                </span>
                                <span className="absolute top-0 left-0 inline-flex items-center gap-1 translate-y-6 group-hover:translate-y-0 transition">
                                    Our Services <ArrowUpRight className="w-3.5 h-3.5" />
                                </span>
                            </span>
                        </Link>
                    </div>

                    <div className="w-full lg:w-1/2">
                        <p className="text-lg md:text-[24px] leading-snug text-gray-800 font-medium max-w-125">
                            An AI-first systems engineering and growth studio, taking AI-built apps to production, migrating legacy WordPress sites, engineering AI-search visibility, and managing hardened DevOps infrastructure.
                        </p>
                    </div>

                    <div className="w-full lg:w-1/2">
                        <div className="relative">
                            <h2 className="text-[44px] sm:text-[50px] lg:text-[72px] font-medium tracking-tight leading-[1.02] lg:mb-8">
                                Modern Problems
                                <br />
                                Require Modern{" "}
                                <span className="inline-flex items-center gap-3">
                                    Solutions
                                    <span className="inline-block w-12 h-12 md:w-16 md:h-16 rounded-lg overflow-hidden shrink-0">
                                        <span
                                            style={{
                                                backgroundImage: "url('/services/pillar-03-rescue.jpg')"
                                            }}
                                            className="block w-full h-full bg-cover bg-center"
                                        />
                                    </span>
                                </span>
                            </h2>

                            <div className="hidden lg:flex flex-col md:flex-row gap-4">
                                <PrimaryButton url="/about/" label="Our Story" />
                                <Link href="/services/" className="group inline-flex items-center justify-center gap-x-2 px-6 py-3 rounded-full font-medium text-xm transition-all duration-300 bg-transparent text-gray-900 hover:rounded-lg hover:bg-gray-50">
                                    <span className="relative overflow-hidden">
                                        <span className="transition inline-flex items-center gap-1 group-hover:-translate-y-6">
                                            Our Services <ArrowUpRight className="w-3.5 h-3.5" />
                                        </span>
                                        <span className="absolute top-0 left-0 inline-flex items-center gap-1 translate-y-6 group-hover:translate-y-0 transition">
                                            Our Services <ArrowUpRight className="w-3.5 h-3.5" />
                                        </span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}