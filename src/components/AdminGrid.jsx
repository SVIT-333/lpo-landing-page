import { useState, useEffect } from 'react'
import Icon from './Icon'

const cards = [
  { icon: 'calendar', title: 'Administrative Support & Scheduling',
    roles: 'Administrative Assistant · Legal Scheduler · Executive Assistant',
    tasks: 'Attorney scheduling and calendar management. Client appointment coordination. Travel arrangements. Internal communications. Supporting firm leadership with day-to-day operations.' },
  { icon: 'dollar-sign', title: 'Finance, Accounting & Billing Solutions',
    roles: 'Legal Billing Specialist · Accounts Payable/Receivable Clerk · Legal Bookkeeper',
    tasks: 'Time entry review and invoice generation. AP/AR processing. Trust account management and reconciliation. Billing dispute resolution. Integration with Clio, PracticePanther, and QuickBooks.' },
  { icon: 'database', title: 'Information Management & Records',
    roles: 'Legal Records Manager · Data Entry Specialist · Document Management Coordinator · Database Administrator',
    tasks: 'Building and maintaining case file databases. Document management and version control. Records digitization and indexing. Supporting eDiscovery data organization.' },
  { icon: 'bar-chart-3', title: 'Legal Data Processing & Case Analysis',
    roles: 'Legal Data Analyst · Judgment Review Specialist · Case Summary Analyst',
    tasks: 'Review and summary analysis of decided cases. Judgment research and outcome tracking. Legal data processing for case strategy. Extracting actionable insights from case law databases for attorney review.' },
]

const metrics = [
  { key: 'invoices', icon: 'receipt', label: 'Invoices sent', value: '248', delta: '+12%', deltaDir: 'up',
    detail: 'AR cycle down from 47 days to 31. Trust reconciled weekly.', color: 'blue' },
  { key: 'tasks', icon: 'check-square', label: 'Open tasks', value: '36', delta: '−8', deltaDir: 'down',
    detail: 'Legal VA triage queue, cleared daily by 9am EST.', color: 'green' },
  { key: 'hours', icon: 'clock', label: 'Hours saved', value: '182', delta: '/wk', deltaDir: 'flat',
    detail: 'Attorney time redirected from admin to billable matters.', color: 'primary' },
]

function AdminInfographic() {
  const [active, setActive] = useState('hours')
  const activeMetric = metrics.find(m => m.key === active)

  useEffect(() => {
    const t = setTimeout(() => {
      const i = metrics.findIndex(m => m.key === active)
      setActive(metrics[(i + 1) % metrics.length].key)
    }, 3800)
    return () => clearTimeout(t)
  }, [active])

  return (
    <div className="infograph" role="figure" aria-label="Live admin operations dashboard">
      <div className="infograph__pill infograph__pill--tl">
        <span className="infograph__dot infograph__dot--green"></span>
        <span>Clio synced</span>
      </div>
      <div className="infograph__pill infograph__pill--br">
        <Icon name="check" className="infograph__pill-icon" size={12} />
        <span>Trust reconciled</span>
      </div>
      <div className="infograph__pill infograph__pill--tr">
        <span className="infograph__dot infograph__dot--blue"></span>
        <span>QuickBooks live</span>
      </div>

      <div className="infograph__card">
        <div className="infograph__head">
          <div className="infograph__head-dots">
            <span></span><span></span><span></span>
          </div>
          <span className="infograph__head-title">Ops · This week</span>
          <span className="infograph__head-live">
            <span className="infograph__live-dot"></span>LIVE
          </span>
        </div>

        <div className="infograph__tiles">
          {metrics.map(m => (
            <button
              key={m.key}
              type="button"
              className={`infograph__tile infograph__tile--${m.color} ${active === m.key ? 'is-active' : ''}`}
              onMouseEnter={() => setActive(m.key)}
              onClick={() => setActive(m.key)}
            >
              <span className="infograph__tile-icon"><Icon name={m.icon} size={14} /></span>
              <span className="infograph__tile-label">{m.label}</span>
              <span className="infograph__tile-value">{m.value}</span>
              <span className={`infograph__tile-delta infograph__tile-delta--${m.deltaDir}`}>
                {m.deltaDir === 'up' && <Icon name="trending-up" size={12} />}
                {m.deltaDir === 'down' && <Icon name="trending-down" size={12} />}
                {m.delta}
              </span>
            </button>
          ))}
        </div>

        <div className="infograph__chart" key={active}>
          <svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1888ff" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#1888ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polyline
              className="infograph__chart-line"
              points={activeMetric.key === 'invoices'
                ? '8,60 48,48 88,52 128,38 168,42 208,28 248,32 290,18'
                : activeMetric.key === 'tasks'
                ? '8,28 48,40 88,36 128,52 168,48 208,62 248,58 290,68'
                : '8,64 48,52 88,56 128,40 168,30 208,24 248,18 290,10'}
              fill="none" stroke="#1888ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            />
            <polyline
              className="infograph__chart-area"
              points={activeMetric.key === 'invoices'
                ? '8,60 48,48 88,52 128,38 168,42 208,28 248,32 290,18 290,80 8,80'
                : activeMetric.key === 'tasks'
                ? '8,28 48,40 88,36 128,52 168,48 208,62 248,58 290,68 290,80 8,80'
                : '8,64 48,52 88,56 128,40 168,30 208,24 248,18 290,10 290,80 8,80'}
              fill="url(#chart-fill)"
            />
          </svg>
          <div className="infograph__detail">
            <strong>{activeMetric.label}</strong>
            <p>{activeMetric.detail}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminGrid() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="admin__header-grid">
          <AdminInfographic />
          <div>
            <span className="eyebrow">Administrative & Operational Support</span>
            <h2 className="h-section">The back-office your firm runs on.</h2>
            <p className="lead">
              Attorneys bill. Everyone else keeps the firm running. We staff
              the full operational layer: scheduling, accounting, records
              management, and legal data processing.
            </p>
          </div>
        </div>
        <div className="admin-grid">
          {cards.map(c => (
            <div key={c.title} className="admin-card">
              <div className="admin-card__icon"><Icon name={c.icon} size={20} /></div>
              <h3 className="admin-card__title">{c.title}</h3>
              <p className="admin-card__roles">{c.roles}</p>
              <p className="admin-card__tasks">{c.tasks}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
