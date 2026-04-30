import Icon from './Icon'
import SocialShare from './SocialShare'

export default function FooterSection() {
  return (
    <footer className="footer">
      <div className="footer__ambient" aria-hidden="true">
        <span className="footer__orb footer__orb--1"></span>
        <span className="footer__orb footer__orb--2"></span>
      </div>
      <div className="container">
        <div className="footer__top">
          <div className="footer__intro">
            <div className="footer__brand">
              <div className="nav__mark">SV</div>
              <div className="nav__wordmark">STAFFVIRTUAL</div>
            </div>
            <p className="footer__tag">
              American Owned. Philippine Based. Building dedicated offshore
              teams since 2009.
            </p>
            <p className="footer__meta">
              <span><Icon name="map-pin" size={14} /> Miami HQ · Cebu Operations</span>
              <span><Icon name="mail" size={14} /> contact@staffvirtual.com</span>
            </p>
          </div>
          <div className="footer__badges">
            <span className="footer__badge"><Icon name="shield-check" size={14} /> ISO 27001</span>
            <span className="footer__badge"><Icon name="lock" size={14} /> HIPAA</span>
            <span className="footer__badge"><Icon name="award" size={14} /> Great Place to Work</span>
            <span className="footer__badge"><Icon name="star" size={14} /> Glassdoor Top Employer</span>
          </div>
        </div>
        <SocialShare
          title="Legal Process Outsourcing Philippines | STAFFVIRTUAL"
          label="Share this page"
        />
        <div className="footer__bottom">
          <span>© 2026 STAFFVIRTUAL. All rights reserved.</span>
          <span className="footer__links">
            <a href="#">Privacy Policy</a>
            <span className="footer__sep">·</span>
            <a href="#">Terms of Service</a>
            <span className="footer__sep">·</span>
            <a href="#">Security</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
