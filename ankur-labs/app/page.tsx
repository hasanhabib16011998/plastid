import PageReveal from "@/components/PageReveal";
import Navbar from "@/components/Navbar"
import Hero from "./components/Hero";
import LogoCloud from "./components/LogoCloud";
import AboutPreview from "./components/AboutPreview";
import FeaturedWork from "./components/FeaturedWork";

export default function HomePage() {
  return (
    <main className="bg-[#EFEEC]" data-barba="container" data-barba-namespace='home'>
      <PageReveal/>
      <Navbar/>
      <div className="px-3">
        <Hero/>
      </div>
      <LogoCloud/>
      <AboutPreview/>
      <div className="p-3">
        <FeaturedWork/>
      </div>
    </main>
  )
}
