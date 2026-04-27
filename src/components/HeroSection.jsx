import Icon from './Icon'

function HeroFloat() {
  return (
    <div className="hero-float" aria-hidden="true">
      <div className="hero-float__rings">
        <span className="hero-float__ring hero-float__ring--lg"></span>
        <span className="hero-float__ring hero-float__ring--md"></span>
        <span className="hero-float__ring hero-float__ring--sm"></span>
      </div>

      <div className="hero-float__el hero-float__el--doc" style={{ animationDelay: '0ms' }}>
        <div className="hero-float__doc">
          <div className="hero-float__doc-head">
            <span className="hero-float__doc-title"></span>
            <span className="hero-float__doc-chip">HIPAA</span>
          </div>
          <span className="hero-float__doc-line" style={{ width: '92%' }}></span>
          <span className="hero-float__doc-line" style={{ width: '76%' }}></span>
          <span className="hero-float__doc-line" style={{ width: '88%' }}></span>
          <span className="hero-float__doc-line" style={{ width: '64%' }}></span>
          <div className="hero-float__doc-sign">
            <span className="hero-float__doc-stamp"><Icon name="check" /></span>
            <span className="hero-float__doc-line" style={{ width: '55%' }}></span>
          </div>
        </div>
      </div>

      <div className="hero-float__el hero-float__el--shield" style={{ animationDelay: '-1.5s' }}>
        <div className="hero-float__shield">
          <Icon name="shield-check" />
          <span className="hero-float__shield-label">ISO 27001</span>
        </div>
      </div>

      <div className="hero-float__el hero-float__el--scale" style={{ animationDelay: '-0.8s' }}>
        <div className="hero-float__chip hero-float__chip--blue">
          <Icon name="scale" />
          <span>U.S. Legal</span>
        </div>
      </div>

      <div className="hero-float__el hero-float__el--clock" style={{ animationDelay: '-2.3s' }}>
        <div className="hero-float__chip">
          <span className="hero-float__pulse"></span>
          <span>24/7 Coverage</span>
        </div>
      </div>

      <div className="hero-float__el hero-float__el--dollar" style={{ animationDelay: '-3s' }}>
        <div className="hero-float__price">
          <span className="hero-float__price-cur">$</span>
          <span className="hero-float__price-num">20<small>/hr</small></span>
          <span className="hero-float__price-cap">Paralegal, FTE</span>
        </div>
      </div>

      <span className="hero-float__dot" style={{ top: '12%', left: '18%' }}></span>
      <span className="hero-float__dot" style={{ top: '78%', left: '74%' }}></span>
      <span className="hero-float__dot" style={{ top: '28%', left: '88%' }}></span>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__bg"></div>
      <div className="hero__grid-lines"></div>
      <div className="container hero__inner">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__eyebrow">Legal Process Outsourcing · Philippines</div>
            <h1 className="hero__h1">
              Your attorneys bill at $450/hr.
              <em>Stop paying them to do administrative work.</em>
            </h1>
            <p className="hero__sub">
              Build a dedicated offshore legal support team in the Philippines to scale your firm's profitability.
              We supply top-tier paralegals, PI intake specialists, eDiscovery analysts, and legal
              researchers trained for U.S. law firms. HIPAA Compliant. ISO 27001 Certified.
            </p>
            <div className="hero__badges">
              <span className="hero__badge">HIPAA Compliant</span>
              <span className="hero__badge">ISO 27001 Certified</span>
              <span className="hero__badge">Great Place to Work</span>
              <span className="hero__badge">Legal LPO Since 2010</span>
            </div>
            <div className="hero__cta-row">
              <a href="#assessment" className="btn btn--primary btn--lg">
                Schedule Strategy Call <Icon name="arrow-right" />
              </a>
              <a href="#services" className="btn btn--ghost-light btn--lg">
                See All Services
              </a>
            </div>
          </div>

          <div className="hero__card">
            <HeroFloat />
            <div className="proof-card">
              <div className="proof-card__section">
                <div className="proof-card__label proof-card__label--accent">Hoglund Law · Case Study</div>
                <div className="proof-card__stats">
                  <div className="proof-card__row">
                    <span className="proof-card__num">475%</span>
                    <span className="proof-card__label-inline">Increase in case fulfillment capacity</span>
                  </div>
                  <div className="proof-card__row">
                    <span className="proof-card__num">$1.1M</span>
                    <span className="proof-card__label-inline">Annual labor cost savings</span>
                  </div>
                  <div className="proof-card__row">
                    <span className="proof-card__num">20</span>
                    <span className="proof-card__label-inline">Legal assistants deployed</span>
                  </div>
                </div>
              </div>
              <div className="proof-card__divider"></div>
              <div className="proof-card__section">
                <div className="proof-card__label proof-card__label--accent">Disability Insurance Law Firm · Since 2010</div>
                <div className="proof-card__stats">
                  <div className="proof-card__row">
                    <span className="proof-card__num">4×</span>
                    <span className="proof-card__label-inline">Case volume growth (200 → 800/mo)</span>
                  </div>
                  <div className="proof-card__row">
                    <span className="proof-card__num">70%</span>
                    <span className="proof-card__label-inline">Cost reduction per case</span>
                  </div>
                  <div className="proof-card__row">
                    <span className="proof-card__num">100K+</span>
                    <span className="proof-card__label-inline">SSDI cases managed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
