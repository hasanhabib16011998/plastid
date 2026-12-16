"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import WorksSection from "./WorksSection";
import ProjectsSection from "./ProjectsSection";
import ServicesSection from "./ServicesSection";
import SkillsSection from "./SkillsSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import ScrollUpButton from "./ScrollUpButton";
import { CONTACT_OPTIONS } from "@/data/portfolio";

export default function PortfolioClient() {
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string | null>(
    null
  );
  const [selectedService, setSelectedService] = useState<string>(
    CONTACT_OPTIONS[0]
  );

  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        <HeroSection onSelectCaseStudy={setSelectedCaseStudyId} />
        <WorksSection
          selectedCaseStudyId={selectedCaseStudyId}
          onSelectCaseStudy={setSelectedCaseStudyId}
        />
        <ProjectsSection />
        <ServicesSection onSelectService={setSelectedService} />
        <SkillsSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
      <ScrollUpButton />
    </>
  );
}
