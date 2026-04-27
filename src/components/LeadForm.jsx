import { useEffect } from 'react'

export default function LeadForm() {
  useEffect(() => {
    function tryCreate() {
      if (window.hbspt && window.hbspt.forms) {
        window.hbspt.forms.create({
          portalId: '1617571',
          formId: '4e3bf5cb-609a-419d-8a1c-0eeae441331f',
          region: 'na1',
          target: '#hs-lpo-form',
        })
      } else {
        setTimeout(tryCreate, 200)
      }
    }
    if (!document.querySelector('script[src*="hsforms.net"]')) {
      const s = document.createElement('script')
      s.charset = 'utf-8'
      s.src = '//js.hsforms.net/forms/embed/v2.js'
      s.onload = tryCreate
      document.head.appendChild(s)
    } else {
      tryCreate()
    }
  }, [])

  return (
    <section id="assessment" className="section form-section">
      <div className="form-section__ambient" aria-hidden="true">
        <span className="form-section__orb form-section__orb--1"></span>
        <span className="form-section__orb form-section__orb--2"></span>
        <span className="form-section__orb form-section__orb--3"></span>
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section__head section__head--center">
          <span className="eyebrow eyebrow--light">Schedule Your Call</span>
          <h2 className="h-section h-section--light">Free your attorneys to focus on billable work.</h2>
          <p className="lead lead--light" style={{ margin: '0 auto' }}>
            In 30 minutes, we assess your current roles, case volume, security
            requirements, and realistic cost savings. You'll leave the call with a
            staffing model and a number, whether or not you work with us.
          </p>
        </div>
        <div className="form-wrap">
          <div className="form-card">
            <div id="hs-lpo-form"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
