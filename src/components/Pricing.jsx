const rows = [
  ['Legal Intake Specialist (PI)', '$40,000–$55,000', '~$14,000', '~68%'],
  ['Paralegal / Legal Assistant / Case Manager', '$55,000–$75,000', '~$20,000', '~65%'],
  ['Legal Virtual Assistant', '$45,000–$60,000', '~$14,000', '~70%'],
  ['Contract Specialist / Analyst', '$65,000–$85,000', '~$22,000', '~70%'],
  ['Legal Researcher / Writer', '$55,000–$80,000', '~$18,000', '~68%'],
  ['eDiscovery / Document Review', '$60,000–$90,000', '~$20,000', '~70%'],
  ['IP Paralegal / Patent Analyst', '$60,000–$85,000', '~$20,000', '~69%'],
  ['Compliance Analyst', '$65,000–$95,000', '~$22,000', '~72%'],
  ['Legal Transcriber / Case Summarizer', '$45,000–$65,000', '~$16,000', '~68%'],
  ['Claims Processor / Specialist', '$45,000–$65,000', '~$16,000', '~68%'],
  ['Medical Records Analyst / Chronology Specialist', '$50,000–$70,000', '~$16,000', '~70%'],
  ['Legal Solutions Architect / Workflow Engineer', '$75,000–$110,000', '~$28,000', '~70%'],
]

export default function Pricing() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow eyebrow--light">Cost Comparison</span>
          <h2 className="h-section h-section--light">What your legal team actually costs, U.S. vs. Philippines.</h2>
          <p className="lead lead--light">
            Mid-level associates bill at $200–$400/hr. Partners exceed $500/hr.
            Every hour an attorney spends drafting routine documents, tracking down medical records, or reviewing discovery is an hour they aren't generating high-margin revenue.
            See the direct bottom-line impact of shifting non-core operations offshore.
          </p>
        </div>

        <div className="pricing">
          <div className="pricing__thead">
            <span>Role</span>
            <span>U.S. Annual</span>
            <span>STAFFVIRTUAL</span>
            <span style={{ justifySelf: 'end' }}>Savings</span>
          </div>
          {rows.map(r => (
            <div key={r[0]} className="pricing__row">
              <span className="pricing__role">{r[0]}</span>
              <span className="pricing__us">{r[1]}</span>
              <span className="pricing__sv">{r[2]}</span>
              <span className="pricing__savings">{r[3]}</span>
            </div>
          ))}
        </div>

        <p className="pricing__footnote">
          Rates are indicative. U.S. figures reflect 2026 national averages.
          STAFFVIRTUAL rates are all-in, including HR, benefits, and management
          infrastructure. Exact pricing depends on role seniority and team size.
          Schedule a strategy call for a custom cost model.
        </p>
      </div>
    </section>
  )
}
