"use client";
import Link from "next/link";

export default function AboutPreview(){
    return(
        <section className="py-10 px-4 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col-reverse lg:flex-row gap-6 lg:gap-12 justify-between items-start">
                    <div className="w-full flex lg:hidden flex-col md:flex-row gap-2"></div>
                </div>
            </div>
        </section>
    )
}