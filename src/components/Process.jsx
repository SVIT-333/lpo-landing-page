const steps = [
  { n: '01', time: 'Week 1', title: 'Discovery & Workflow Audit',
    body: '30-minute strategy call to assess role requirements, security needs, case management systems, and realistic cost savings. We map your firm\'s operational bottlenecks and define strict KPIs.' },
  { n: '02', time: 'Weeks 2–3', title: 'Precision Legal Recruiting',
    body: 'We recruit candidates with verified legal training and relevant experience. You interview the final shortlisted candidates. You have the ultimate say on who joins your dedicated team.' },
  { n: '03', time: 'Days 1–90', title: 'Structured Onboarding & Integration',
    body: 'Custom workflow training, seamless integration into your case management systems, and active performance monitoring. We track metrics to ensure immediate ROI by week one, not month three.' },
  { n: '04', time: 'Ongoing', title: 'Scale Caseloads Profitably',
    body: 'Add specialized roles dynamically as your firm\'s caseload grows. Your dedicated team leader ensures output aligns with your strict SLAs.' },
]

export default function Process() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">Our Process</span>
          <h2 className="h-section">From strategy call to productive legal team in 30 days.</h2>
          <p className="lead">
            We don't hand you a job posting and wish you luck. We recruit, vet,
            onboard, and actively manage your offshore team with the same rigorous standards you demand from your domestic attorneys.
          </p>
        </div>
        <div className="process">
          {steps.map(s => (
            <div key={s.n} className="step">
              <div className="step__num">{s.n}</div>
              <div className="step__time">{s.time}</div>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__body">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
