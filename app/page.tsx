import Header from "@/components/header"
import Hero from "@/components/hero"
import Rooms from "@/components/rooms"
import Services from "@/components/services"
import Booking from "@/components/booking"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Rooms />
      <Services />
      <Booking />
      <Contact />
      <Footer />
    </main>
  )
}
