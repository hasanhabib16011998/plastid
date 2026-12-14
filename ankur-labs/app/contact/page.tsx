import type { Metadata } from "next";
import PageReveal from "@/components/PageReveal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact | Ankur Labs",
  description:
    "Start a 48-hour technical sprint, headless build, production rescue, or ongoing DevOps retainer with Ankur Labs.",
};

export default function ContactPage() {
  return (
    <main className="bg-[#EFEEEC]" data-barba="container" data-barba-namespace="contact">
      <PageReveal />
      <Navbar lightSurface />
      <ContactClient />
      <Footer />
    </main>
  );
}
