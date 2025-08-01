import { HeroSection } from "@/components/hero-section"
import { BiographySection } from "@/components/biography-section"
import { UpcomingWorksSection } from "@/components/upcoming-works-section"
import { GallerySection } from "@/components/gallery-section"
import { SocialSection } from "@/components/social-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <UpcomingWorksSection />
      <BiographySection />
      <GallerySection />
      <SocialSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
