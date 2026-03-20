import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TrustSection } from "@/components/trust-section"
import { ProgramsSection } from "@/components/programs-section"
import { AboutSection } from "@/components/about-section"
import { ScheduleSection } from "@/components/schedule-section"
import { TrainersSection } from "@/components/trainers-section"
import { GallerySection } from "@/components/gallery-section"
import { ConsultationForm } from "@/components/consultation-form"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <TrustSection />
      <ProgramsSection />
      <AboutSection />
      <ScheduleSection />
      <TrainersSection />
      <GallerySection />
      <ConsultationForm />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
