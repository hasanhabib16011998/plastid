import PageReveal from "@/components/PageReveal";
import Navbar from "@/components/Navbar"

export default function HomePage() {
  return (
    <main className="bg-[#EFEEC]" data-barba="container" data-barba-namespace='home'>
      <PageReveal/>
      <Navbar/>
    </main>
  )
}
