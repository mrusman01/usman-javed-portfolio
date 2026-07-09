import { Nav } from "@/components/site/nav"
import { Hero } from "@/components/site/hero"
import { Work } from "@/components/site/work"
import { About } from "@/components/site/about"
import { Resume } from "@/components/site/resume"
import { Testimonials } from "@/components/site/testimonials"
import { Contact } from "@/components/site/contact"
import { Footer } from "@/components/site/footer"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Resume />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
