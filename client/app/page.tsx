import Navbar from "@/components/navbar"
import Hero from "@/components/Hero"
import PopularArticles from "@/components/PopularArticles"
import LatestSection from "@/components/LatestSections"
import Projects from "@/components/Projects"
import Footer from "@/components/Footer"
import AuthImage from "@/components/AuthImage"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <PopularArticles />
      <LatestSection />
      <Projects />
      <Footer/>
      <AuthImage/>
    </main>
  )
}
