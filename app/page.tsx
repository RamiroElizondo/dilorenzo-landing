import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ServicesTabs } from "@/components/services-tabs"
import { Timeline } from "@/components/timeline"
import { GalleryGrid } from "@/components/gallery-grid"
import { NewsCards } from "@/components/news-cards"
import { BookingSection } from "@/components/booking-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <ServicesTabs />
      <Timeline />
      <GalleryGrid />
      <NewsCards />
      <BookingSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
