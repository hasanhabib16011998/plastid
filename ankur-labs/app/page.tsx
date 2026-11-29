import PageReveal from "@/components/PageReveal";
import Navbar from "@/components/Navbar"
import Hero from "./components/Hero";

export default function HomePage() {
  return (
    <main className="bg-[#EFEEC]" data-barba="container" data-barba-namespace='home'>
      <PageReveal/>
      <Navbar/>
      <div className="px-3">
        <Hero/>
      </div>
    </main>
  )
}
