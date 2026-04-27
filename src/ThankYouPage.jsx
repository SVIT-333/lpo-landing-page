import { Check, ArrowRight, Phone } from 'lucide-react'

const steps = [
  {
    n: '1',
    title: 'Strategy Call Scheduling',
    text: "We'll reach out to schedule a 30-minute call to discuss your legal process outsourcing requirements and how our dedicated Philippine legal team can support your firm.",
  },
  {
    n: '2',
    title: 'Custom Legal Assessment',
    text: "We'll analyze your case volume, practice areas, and specific legal workflows — then show you exactly what a dedicated offshore legal team can save you in time and cost.",
  },
  {
    n: '3',
    title: 'Team Structure Proposal',
    text: "If we're a good fit, we'll provide a detailed proposal with roles (paralegals, intake specialists, eDiscovery, and more), costs, and a full implementation timeline.",
  },
]

export default function ThankYouPage() {
  return (
    <>
      {/* Nav */}
      <nav className="ty-nav">
        <div className="ty-nav__inner">
          <a href="/" className="nav__brand">
            <div className="nav__mark">SV</div>
            <div className="nav__wordmark">STAFFVIRTUAL</div>
          </a>
          <a href="tel:+17862927500" className="ty-nav__phone">
            <Phone size={14} />
            +1 (786) 292-7500
          </a>
        </div>
      </nav>

      {/* Main */}
      <main className="ty-hero">
        {/* Ambient orbs */}
        <div className="ty-hero__ambient" aria-hidden="true">
          <span className="ty-hero__orb ty-hero__orb--1"></span>
          <span className="ty-hero__orb ty-hero__orb--2"></span>
        </div>

        <div className="ty-hero__content">
          {/* Success icon */}
          <div className="ty-success-icon">
            <Check size={36} strokeWidth={2.5} />
          </div>

          <div className="ty-eyebrow">Message Received</div>

          <h1 className="ty-title">Thank You for Reaching Out!</h1>

          <p className="ty-body">
            We've received your information and a member of our legal team will be in touch
            within 24 hours to schedule your strategy call.
          </p>

          {/* Steps */}
          <div className="ty-steps">
            {steps.map(s => (
              <div key={s.n} className="ty-step">
                <div className="ty-step__num">{s.n}</div>
                <div className="ty-step__body">
                  <div className="ty-step__title">{s.title}</div>
                  <div className="ty-step__text">{s.text}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="ty-ctas">
            <a href="https://staffvirtual.com" className="btn btn--primary btn--lg">
              Return to Homepage <ArrowRight size={16} />
            </a>
            <a href="https://staffvirtual.com/solutions/legal-process-outsourcing/" className="btn btn--ghost-dark btn--lg">
              Learn More About LPO Teams
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="ty-footer">
        <div className="ty-footer__inner">
          <div className="ty-footer__top">
            <div className="ty-footer__brand">
              <div className="footer__brand" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div className="nav__mark">SV</div>
                <div className="nav__wordmark">STAFFVIRTUAL</div>
              </div>
              <p className="ty-footer__tagline">
                <strong>American Owned. Philippine Based.</strong><br />
                Building dedicated offshore teams since 2009.
              </p>
              <div className="ty-footer__certs">
                <span className="ty-footer__cert">ISO 27001</span>
                <span className="ty-footer__cert">HIPAA Compliant</span>
                <span className="ty-footer__cert">Great Place to Work</span>
                <span className="ty-footer__cert">Glassdoor Top Employer</span>
              </div>
            </div>
            <div className="ty-footer__col">
              <h4>Miami HQ</h4>
              <p>Miami, Florida, USA</p>
            </div>
            <div className="ty-footer__col">
              <h4>Cebu Operations</h4>
              <p>Cebu City, Philippines</p>
            </div>
          </div>
          <div className="ty-footer__bottom">
            <span>© 2026 STAFFVIRTUAL. All rights reserved.</span>
            <a href="mailto:contact@staffvirtual.com">contact@staffvirtual.com</a>
          </div>
        </div>
      </footer>
    </>
  )
}
