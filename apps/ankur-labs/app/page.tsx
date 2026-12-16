import PageReveal from "@/components/PageReveal";
import Navbar from "@/components/Navbar"
import Hero from "./components/Hero";
import StartingPoint from "./components/StartingPoint";
import LogoCloud from "./components/LogoCloud";
import AboutPreview from "./components/AboutPreview";
import FeaturedWork from "./components/FeaturedWork";
import PrimaryButton from "./components/ui/PrimaryButton";
import OurServices from "./components/OurServices";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <main className="bg-[#EFEEC]" data-barba="container" data-barba-namespace='home'>
      <PageReveal/>
      <Navbar/>
      <div className="px-3">
        <Hero/>
      </div>
      <StartingPoint/>
      <LogoCloud/>
      <AboutPreview/>
      <div className="p-3">
        <FeaturedWork/>
        <div className="flex justify-center items-center mt-6">
          <PrimaryButton label="Explore Our Work" url="#"/>
        </div>
      </div>
      <OurServices/>
      <Footer/>
    </main>
  )
}
