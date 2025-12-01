import { Navbar } from "@/components/Navbar"
import { HeroSection } from "@/components/Hero-section"
import { ServicesSection } from "@/components/Services-section"
import { PortfolioSection } from "@/components/Portfolio-section"
import { AboutSection } from "@/components/About-section"
import { ContactSection } from "@/components/Contact-section"
import { Footer } from "@/components/Footers"


export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection/>
      <AboutSection/>
      <ContactSection/>
      <Footer/>

    </>
  )
}