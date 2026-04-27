import { useEffect } from 'react'
import Nav from './components/Nav'
import HeroSection from './components/HeroSection'
import TrustBar from './components/TrustBar'
import ProofBanner from './components/ProofBanner'
import ServicesGrid from './components/ServicesGrid'
import AdminGrid from './components/AdminGrid'
import Comparison from './components/Comparison'
import Pricing from './components/Pricing'
import Process from './components/Process'
import FAQ from './components/FAQ'
import LeadForm from './components/LeadForm'
import FooterSection from './components/FooterSection'

export default function App() {
  useEffect(() => {
    // Match original Tweak defaults
    document.body.setAttribute('data-accent', 'blue')
    document.body.setAttribute('data-hero', 'light')
    document.body.setAttribute('data-pricing', 'comfortable')

    // Reveal observer
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.15 })
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Nav />
      <main>
        <HeroSection />
        <TrustBar />
        <ProofBanner />
        <ServicesGrid />
        <AdminGrid />
        <Comparison />
        <Pricing />
        <Process />
        <FAQ />
        <LeadForm />
      </main>
      <FooterSection />
    </>
  )
}
