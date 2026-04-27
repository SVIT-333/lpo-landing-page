import Icon from './Icon'

const faqs = [
  { q: 'Can offshore paralegals handle U.S.-specific legal work?',
    a: 'Yes. We hire candidates with paralegal training and prior experience supporting U.S. law firms. Custom workflow training before day one covers your jurisdiction\'s procedures, your case management system, and your firm\'s standards. A disability insurance law firm has relied on this model since 2010.' },
  { q: 'Can your team handle high-volume PI intake?',
    a: 'Yes. Legal Intake is one of our highest-demand roles for PI firms. Our intake specialists are trained on PI-specific workflows: prospect qualifying, conflict checks, retainer management, and handoff to the case team. We build the intake pipeline around your volume, whether that\'s 50 calls per month or 500.' },
  { q: 'How do you protect client confidentiality and medical records?',
    a: 'ISO 27001 certified facilities. HIPAA-compliant infrastructure. Secure workstations with endpoint protection. NDAs signed before any client work begins. We\'ve managed over 100,000 SSDI cases involving sensitive financial and medical records since 2010, so HIPAA handling is 15 years of operational practice, not a form we sign.' },
  { q: 'What practice management software does your team use?',
    a: 'Our teams are trained on Clio, MyCase, PracticePanther, Filevine, NetDocuments, PracticeMaster, CloudLex, CASEpeer, and Neos. Our Legal Ops & Workflow Automation team also works across HubSpot, Salesforce, Zoho, and Lawmatics. If you use a different platform, we build a training module for it during onboarding.' },
  { q: 'What is the difference between this and using a traditional LPO?',
    a: 'LPOs bill by the project. Your work competes for capacity with other clients, and you have limited visibility into who is doing the work. With STAFFVIRTUAL, you get a dedicated team that works exclusively for your firm. They learn your workflows, your preferences, your case types. That institutional knowledge stays with your firm.' },
  { q: 'Can you support workflow automation in our practice management software?',
    a: 'Yes. Our Legal Ops & Workflow Automation team designs end-to-end automations across HubSpot, Salesforce, and Zoho, with data integration into Clio, Lawmatics, and Filevine. For PI firms, we manage SOL tracking, medical record workflows, and settlement triggers in CloudLex, CASEpeer, and Neos. We eliminate manual handoffs so your team grows caseload without growing administrative headcount.' },
  { q: 'What is the minimum team size to get started?',
    a: 'Most firms start with 2–5 professionals and expand as caseload grows. The strategy call is designed to identify the right starting configuration for your firm\'s current volume. No large upfront commitment required.' },
  { q: 'How long until the team is productive?',
    a: 'Most teams are contributing within the first two weeks. Structured 90-day onboarding means you see measurable output by end of month one, not just orientation. Hoglund Law saw capacity growth in their first quarter. A disability insurance law firm client grew from 200 to 800 cases per month over two years.' },
]

export default function FAQ() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">Common Questions</span>
          <h2 className="h-section">Questions law firms ask before their first call.</h2>
        </div>
        <div className="faq__grid">
          {faqs.map((f, i) => (
            <details key={f.q} className="faq-item" open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <span className="faq-item__icon"><Icon name="plus" size={16} /></span>
              </summary>
              <div className="faq-item__answer">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
