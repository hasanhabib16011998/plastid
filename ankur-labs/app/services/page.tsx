import type { Metadata } from "next";
import PageReveal from "@/components/PageReveal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services | Ankur Labs",
  description:
    "Full-stack infrastructure & growth capabilities: Next.js Growth & AI-SEO, Multi-Brand Headless Architecture, Vibe-Code to Production Rescue, Managed Cloud & DevOps, and Custom Enterprise Software.",
};

export default function ServicesPage() {
  return (
    <main className="bg-[#EFEEEC]" data-barba="container" data-barba-namespace="services">
      <PageReveal />
      <Navbar lightSurface />
      <ServicesClient />
      <Footer />
    </main>
  );
}
