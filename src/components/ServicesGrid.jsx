import { useState } from 'react'
import Icon from './Icon'

const services = [
  { n: '01', title: 'Legal Intake & Client Onboarding (Personal Injury)',
    roles: 'Intake Specialist · Client Liaison · Legal Intake Coordinator',
    tasks: 'First-contact intake for PI prospects. Qualifying leads, collecting incident details, executing strict conflict checks, and accelerating signed retainers to the case team. Managing the intake pipeline to ensure zero lead leakage. Built for high-volume practices processing 50–500+ intakes monthly.' },
  { n: '02', title: 'Paralegal Support & Case Management',
    roles: 'Paralegal · Legal Assistant · Litigation Paralegal · Case Manager',
    tasks: 'Comprehensive case preparation, court filings, and drafting critical legal documents. Organizing complex evidence and exhibits. Managing case calendars, milestone tracking, and strict statutory deadlines across active matters.' },
  { n: '03', title: 'Legal Virtual Assistant',
    roles: 'Legal Virtual Assistant · Remote Legal Support Specialist',
    tasks: 'High-level administrative coordination, client communications, document organization, calendar management, and scheduling. A true operational force multiplier allowing attorneys to focus exclusively on billable matters.' },
  { n: '04', title: 'Contract Management & Review',
    roles: 'Contract Specialist · Contract Analyst · Legal Associate',
    tasks: 'End-to-end drafting, reviewing, and redlining of commercial agreements. Maintaining secure digital repositories and proactively tracking renewal dates, obligations, and key milestones to mitigate contractual risk.' },
  { n: '05', title: 'Legal Research & Writing',
    roles: 'Legal Researcher · Legal Analyst · Legal Writer',
    tasks: 'Deep-dive case law research, rigorous statute reviews, and multi-jurisdictional analysis. Drafting trial briefs, precise memoranda, and legal summaries to free up senior counsel for high-level strategy and courtroom litigation.' },
  { n: '06', title: 'Document Review & eDiscovery',
    roles: 'Document Review Attorney · eDiscovery Specialist · Litigation Support Analyst',
    tasks: 'Reviewing massive document volumes for relevance, strict privilege, and confidentiality. Organizing complex discovery sets and chronologies. Supporting massive litigation teams without exorbitant agency billing markups.' },
  { n: '07', title: 'Intellectual Property',
    roles: 'IP Paralegal · Patent Analyst · Trademark Specialist',
    tasks: 'Exhaustive patent research, prior art searches, and trademark monitoring. Managing rigorous IP docketing and supporting prosecution teams with volume-heavy, high-stakes portfolios and complex filing renewals.' },
  { n: '08', title: 'Compliance & Regulatory',
    roles: 'Compliance Analyst · Regulatory Affairs Associate · Legal Compliance Specialist',
    tasks: 'Proactive monitoring of regulatory changes across jurisdictions. Preparing meticulous compliance reports and audit documentation. Maintaining pristine audit trails and supporting internal corporate controls programs.' },
  { n: '09', title: 'Legal Transcription & Summarization',
    roles: 'Legal Transcriber · Case Summarization Specialist · Legal Documentation Officer',
    tasks: 'High-accuracy transcription of highly sensitive court proceedings, depositions, and evidentiary hearings. Condensing raw testimony into organized, fully searchable records to streamline trial preparation and long-term case strategy.' },
  { n: '10', title: 'Claims Processing',
    roles: 'Claims Specialist · Claims Handler · Claims Assessor · Medical Claims Processor',
    tasks: 'Managing Auto, Property, and Health claims from First Notice of Loss (FNOL) to rigorous resolution. Verifying strict coverage, assessing liability, and calculating precise payouts using tech-driven fraud detection workflows.' },
  { n: '11', title: 'Medical Records',
    roles: 'Records Analyst · Chronology Specialist',
    tasks: 'Transforming voluminous, complex medical records into hyperlinked, easily searchable chronologies. Extracting key treatment data and calculating precise "special damages" for Personal Injury demand letters and accelerated settlements.' },
  { n: '12', title: 'Legal Ops & Workflow Automation',
    roles: 'Legal Solutions Architect · CRM Specialist · Workflow Engineer',
    tasks: 'We engineer and manage the "digital engine" of your firm. End-to-end operational automations across HubSpot, Salesforce, and Zoho, with deep data integration into Clio, Lawmatics, and Filevine. We eliminate manual handoffs to scale caseloads efficiently.' },
]

const roles = [
  { icon: 'user-check', label: 'PI Intake', desc: 'First-contact intake & conflict checks', x: 14, y: 14, size: 'sm', delay: '0s' },
  { icon: 'file-text', label: 'Paralegal', desc: 'Filings, drafting, case calendars', x: 78, y: 10, size: 'md', delay: '-1.2s' },
  { icon: 'search', label: 'Research', desc: 'Case law, statutes, briefs', x: 6, y: 58, size: 'md', delay: '-0.6s' },
  { icon: 'file-check', label: 'Contracts', desc: 'Drafting, redlining, renewals', x: 82, y: 60, size: 'sm', delay: '-2.1s' },
  { icon: 'shield', label: 'eDiscovery', desc: 'Review, privilege, production', x: 20, y: 84, size: 'sm', delay: '-1.6s' },
  { icon: 'badge-check', label: 'Compliance', desc: 'HIPAA, audits, regulatory', x: 72, y: 82, size: 'md', delay: '-0.3s' },
  { icon: 'zap', label: 'Automation', desc: 'Clio, Salesforce, Lawmatics flows', x: 46, y: 5, size: 'sm', delay: '-2.8s' },
]

function RoleGraph() {
  const [hovered, setHovered] = useState(null)
  return (
    <div className="rolegraph" aria-label="Interactive map of legal roles we staff">
      <div className="rolegraph__rings">
        <span className="rolegraph__ring rolegraph__ring--outer"></span>
        <span className="rolegraph__ring rolegraph__ring--mid"></span>
        <span className="rolegraph__ring rolegraph__ring--inner"></span>
      </div>

      <svg className="rolegraph__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {roles.map((r, i) => (
          <line key={i} x1="50" y1="50"
            x2={r.x + (r.size === 'md' ? 8 : 6)}
            y2={r.y + (r.size === 'md' ? 8 : 6)}
            stroke="#1888ff"
            strokeOpacity={hovered === i ? 0.7 : 0.18}
            strokeWidth="0.25"
            strokeDasharray="0.6 0.6"
            style={{ transition: 'stroke-opacity 250ms' }}
          />
        ))}
      </svg>

      <div className="rolegraph__hub">
        <div className="rolegraph__hub-inner">
          <span className="rolegraph__hub-label">SV</span>
          <span className="rolegraph__hub-sub">Your team</span>
        </div>
        <span className="rolegraph__pulse"></span>
      </div>

      {roles.map((r, i) => (
        <button key={i} type="button"
          className={`rolegraph__node rolegraph__node--${r.size} ${hovered === i ? 'is-hovered' : ''}`}
          style={{ left: `${r.x}%`, top: `${r.y}%`, animationDelay: r.delay }}
          onMouseEnter={() => setHovered(i)}
          onFocus={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          onBlur={() => setHovered(null)}
          aria-label={`${r.label}: ${r.desc}`}>
          <Icon name={r.icon} />
        </button>
      ))}

      {hovered !== null && (
        <div className="rolegraph__tooltip">
          <strong>{roles[hovered].label}</strong>
          <span>{roles[hovered].desc}</span>
        </div>
      )}

      <div className="rolegraph__legend">
        <span className="rolegraph__legend-dot"></span>
        <span>Hover a role to connect it to your firm</span>
      </div>
    </div>
  )
}

export default function ServicesGrid() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="services__header-grid">
          <div>
            <span className="eyebrow">Core Legal Support Services</span>
            <h2 className="h-section">Every role your firm outsources to an LPO, we staff directly.</h2>
            <p className="lead" style={{ marginTop: 20 }}>
              LPOs charge project markups on every task. STAFFVIRTUAL builds a
              dedicated team that works exclusively for your firm, learns your
              workflows, and stays. Same talent the LPO would hire, without the
              agency margin on top.
            </p>
            <div className="services__stat-row" style={{ marginTop: 28 }}>
              <div className="services__stat-item"><strong>7.2 yr</strong><span>Average tenure</span></div>
              <div className="services__stat-item"><strong>95.6%</strong><span>Client retention</span></div>
              <div className="services__stat-item"><strong>50–70%</strong><span>Cost reduction</span></div>
            </div>
          </div>
          <RoleGraph />
        </div>

        <div className="service-grid">
          {services.map(s => (
            <div key={s.n} className="service-card">
              <div className="service-card__number">{s.n}</div>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__roles">{s.roles}</p>
              <p className="service-card__tasks">{s.tasks}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
