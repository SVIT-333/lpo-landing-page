import Icon from './Icon'

const bad = [
  'Shared talent pool, so your project competes with other clients',
  'No institutional memory. Every engagement resets',
  'Project-based pricing with markup on every single task',
  'Limited visibility into who is actually doing the work',
  'High attrition, with typical 18 to 24 month industry tenure',
  'Generic quality control managed by a third party',
]
const good = [
  'Dedicated team works exclusively for your firm',
  '7.2-year average tenure, so your team learns your firm deeply',
  'Fixed monthly cost per FTE. Predictable and scalable margins',
  'Full transparency. You manage the team directly',
  'Great Place to Work certified. Professionals who stay',
  'ISO 27001 certified, HIPAA-compliant infrastructure',
]

export default function Comparison() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">Why STAFFVIRTUAL vs. Traditional LPOs</span>
          <h2 className="h-section">LPOs sell billable hours. We build your dedicated team.</h2>
          <p className="lead">
            The difference is ownership. With a traditional LPO, you're a client paying a premium for fragmented tasks.
            With STAFFVIRTUAL, you're an employer scaling a dedicated offshore team without the domestic overhead.
          </p>
        </div>
        <div className="compare">
          <div className="compare__card compare__card--bad">
            <div className="compare__head">Traditional LPO</div>
            <div className="compare__body">
              {bad.map(row => (
                <div key={row} className="compare__row">
                  <span className="compare__icon"><Icon name="x-circle" size={16} /></span>
                  <span className="compare__text">{row}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="compare__card compare__card--good">
            <div className="compare__head">STAFFVIRTUAL</div>
            <div className="compare__body">
              {good.map(row => (
                <div key={row} className="compare__row">
                  <span className="compare__icon"><Icon name="check-circle-2" size={16} /></span>
                  <span className="compare__text">{row}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
