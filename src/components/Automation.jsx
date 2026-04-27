import Icon from './Icon'

const pills = [
  { icon: 'clipboard-list', text: 'Client Intake & Onboarding' },
  { icon: 'file-text', text: 'Document Generation' },
  { icon: 'clock', text: 'Billing & Time Tracking' },
  { icon: 'calendar-check', text: 'Deadline & Task Management' },
  { icon: 'message-square', text: 'Client Communication & Reviews' },
]

export default function Automation() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow eyebrow--light">Workflow Automation</span>
          <h2 className="h-section h-section--light">We don't just staff your team. We manage your systems too.</h2>
          <p className="lead lead--light">
            Workflow automation replaces manual, repetitive tasks with consistent
            digital systems. The non-billable administrative work that consumes
            hours of attorney time every day (intake forms, deadline tracking,
            document generation, billing) can be automated. We build and manage
            those systems for you.
          </p>
        </div>

        <div className="auto__pills">
          {pills.map(p => (
            <span key={p.text} className="auto__pill"><Icon name={p.icon} size={14} />{p.text}</span>
          ))}
        </div>

        <div className="auto__grid">
          <div className="auto__card">
            <div className="auto__card-label">PI Practice Automation</div>
            <p className="auto__card-intro">
              Generic legal software misses PI-specific needs like SOL tracking
              and medical record management. We manage the data layer for
              CloudLex, CASEpeer, and Neos.
            </p>
            <div className="auto__feature">
              <div className="auto__feature-icon"><Icon name="file-heart" size={18} /></div>
              <div>
                <h4>Medical Record Management</h4>
                <p>Automatically issue record requests, follow up with providers, alert staff when bills are uploaded. End-to-end management from request to file organization.</p>
              </div>
            </div>
            <div className="auto__feature">
              <div className="auto__feature-icon"><Icon name="alarm-clock" size={18} /></div>
              <div>
                <h4>SOL Tracking & Case Milestones</h4>
                <p>Statute of Limitations calculated as an anchor date. Reminder tasks auto-assigned to attorneys months and weeks before the deadline. No deadline falls through a staffing gap.</p>
              </div>
            </div>
            <div className="auto__feature">
              <div className="auto__feature-icon"><Icon name="zap" size={18} /></div>
              <div>
                <h4>Settlement Triggers</h4>
                <p>Workflows notify the finance team to prepare disbursements and track liens the moment a case moves to settlement phase. We manage the underlying data.</p>
              </div>
            </div>
            <div className="auto__software">
              <span className="auto__software-pill">CloudLex</span>
              <span className="auto__software-pill">CASEpeer</span>
              <span className="auto__software-pill">Neos</span>
            </div>
          </div>

          <div className="auto__card">
            <div className="auto__card-label">eDiscovery Automation</div>
            <p className="auto__card-intro">
              Modern eDiscovery for PI is about managing the evidence avalanche:
              thousands of pages of medical files, dashcam footage, social media,
              and wearables data. We manage the data pipeline feeding your AI tools.
            </p>
            <div className="auto__feature">
              <div className="auto__feature-icon"><Icon name="activity" size={18} /></div>
              <div>
                <h4>Automated Medical Chronologies</h4>
                <p>AI tools parse thousands of pages of medical records to instantly generate treatment timelines, highlighting gaps in care that could impact causation arguments.</p>
              </div>
            </div>
            <div className="auto__feature">
              <div className="auto__feature-icon"><Icon name="video" size={18} /></div>
              <div>
                <h4>Multimedia & Social Evidence</h4>
                <p>AI video analysis scans dashcam and surveillance footage. We organize and process the raw evidence files that feed these tools.</p>
              </div>
            </div>
            <div className="auto__feature">
              <div className="auto__feature-icon"><Icon name="pen-line" size={18} /></div>
              <div>
                <h4>Discovery Response Drafting Support</h4>
                <p>AI handles the first pass of interrogatories and requests for production by drawing from uploaded case files. We manage document preparation and upload workflows.</p>
              </div>
            </div>
            <div className="auto__software">
              <span className="auto__software-pill">Paxton AI</span>
              <span className="auto__software-pill">Relativity</span>
              <span className="auto__software-pill">Everlaw</span>
            </div>
          </div>
        </div>

        <div className="auto__cta">
          <p>Want to see how this works for your practice management stack?</p>
          <a href="#assessment" className="btn btn--primary">
            Schedule a workflow assessment <Icon name="arrow-right" size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
