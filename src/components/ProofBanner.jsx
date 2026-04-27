import { useState, useEffect, useRef } from 'react'
import Icon from './Icon'

function CaseStudyFlow({ tag, firm, headline, body, steps, stats, quote, cite }) {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setInView(true) })
    }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || hovered) return
    const t = setInterval(() => {
      setActive(a => (a + 1) % steps.length)
    }, 2200)
    return () => clearInterval(t)
  }, [inView, hovered, steps.length])

  return (
    <div className="case-flow" ref={ref}>
      <div className="case-flow__tag">{tag}</div>
      <h3 className="case-flow__headline">{headline}</h3>
      <p className="case-flow__body">{body}</p>

      <div className={`case-flow__track ${inView ? 'is-live' : ''}`} onMouseLeave={() => setHovered(false)}>
        <div className="case-flow__rail">
          <div className="case-flow__rail-fill" style={{ width: `${(active / (steps.length - 1)) * 100}%` }}></div>
        </div>
        {steps.map((s, i) => (
          <div
            key={i}
            className={`case-flow__step ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
            onMouseEnter={() => { setHovered(true); setActive(i) }}
            onClick={() => { setHovered(true); setActive(i) }}
          >
            <div className="case-flow__node"><Icon name={s.icon} /></div>
            <div className="case-flow__label">
              <span className="case-flow__months">{s.months}</span>
              <span className="case-flow__title">{s.title}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="case-flow__detail" key={active}>
        <div className="case-flow__detail-eyebrow">
          <span>Step {active + 1} of {steps.length}</span>
          <span>{steps[active].months}</span>
        </div>
        <strong>{steps[active].title}</strong>
        <p>{steps[active].detail}</p>
      </div>

      <div className="proof__stats">
        {stats.map((s, i) => (
          <div key={i} className="proof__stat"><strong>{s.n}</strong><span>{s.l}</span></div>
        ))}
      </div>

      {quote && (
        <blockquote className="proof__quote">
          "{quote}"
          <cite>{cite}</cite>
        </blockquote>
      )}
    </div>
  )
}

export default function ProofBanner() {
  return (
    <section className="proof">
      <div className="proof__ambient" aria-hidden="true">
        <span className="proof__orb proof__orb--1"></span>
        <span className="proof__orb proof__orb--2"></span>
        <span className="proof__orb proof__orb--3"></span>
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="proof__intro">
          <span className="eyebrow eyebrow--light">Case Studies · Real Outcomes</span>
          <h2 className="h-section h-section--light">How firms 4× capacity without adding U.S. headcount.</h2>
        </div>

        <div className="proof__grid">
          <CaseStudyFlow
            tag="Bankruptcy & SSDI Law Firm"
            firm="Hoglund Law"
            headline="475% more cases. $1.1M saved. Every year."
            body="Hoglund Law, one of the largest consumer bankruptcy and SSDI firms in the U.S., deployed a 20-person offshore legal ops team through STAFFVIRTUAL. Every team member trained on U.S. legal workflows and HIPAA compliance before day one."
            steps={[
              { icon: 'search', title: 'Intake audit', detail: 'Mapped 14 bottlenecks across intake, medical records, and court filings.', months: 'Mo. 1' },
              { icon: 'users', title: 'Team build', detail: 'Recruited 20 FTEs (paralegals, records, intake), all U.S. legal trained.', months: 'Mo. 2–6' },
              { icon: 'shield-check', title: 'HIPAA + workflows', detail: 'Compliance training + parallel shadow-casing on live files.', months: 'Mo. 6–12' },
              { icon: 'trending-up', title: 'Capacity scaled', detail: '475% case fulfillment increase. Cost-to-serve down by 60%.', months: 'Mo. 36' },
            ]}
            stats={[
              { n: '475%', l: 'Capacity growth' },
              { n: '$1.1M', l: 'Annual savings' },
              { n: '20', l: 'FTEs in 36 months' },
            ]}
          />

          <CaseStudyFlow
            tag="SSDI Disability · Partner Since 2010"
            firm="Disability Insurance Law Firm"
            headline="200 cases/mo to 800. 70% lower cost per case."
            body="A disability insurance law firm, one of the first virtual law firms in the U.S., has run its entire legal operations through STAFFVIRTUAL since 2010. Medical records, paralegal, accounting, and IT support. Over 100,000 SSDI cases managed."
            steps={[
              { icon: 'phone-call', title: 'Pilot team', detail: 'Started with 3 FTEs handling medical records retrieval only.', months: '2010' },
              { icon: 'layers', title: 'Vertical expansion', detail: 'Added paralegal, accounting, and IT support, one function at a time.', months: '2012–15' },
              { icon: 'workflow', title: 'Full operations', detail: 'Entire back-office runs through STAFFVIRTUAL; Miami team focuses on advocacy.', months: '2016+' },
              { icon: 'trophy', title: '100K+ cases', detail: '800 cases/mo steady-state. 70% lower cost per case vs. U.S. baseline.', months: 'Today' },
            ]}
            stats={[
              { n: '4×', l: 'Case volume growth' },
              { n: '70%', l: 'Cost reduction' },
              { n: '100K+', l: 'SSDI cases managed' },
            ]}
            quote="STAFFVIRTUAL is our secret weapon that gives our firm a competitive advantage."
            cite="Attorney, Disability Insurance Law Firm"
          />
        </div>
      </div>
    </section>
  )
}
