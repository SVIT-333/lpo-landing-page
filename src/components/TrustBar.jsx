import { Fragment } from 'react'
import Icon from './Icon'

const items = [
  { icon: 'award', text: 'Great Place to Work Certified' },
  { icon: 'shield-check', text: 'ISO 27001 · HIPAA Compliant' },
  { icon: 'calendar-clock', text: '7.2-Year Avg. Employee Tenure' },
  { icon: 'landmark', text: 'Legal LPO Since 2010' },
  { icon: 'check-circle-2', text: '95.6% Client Retention' },
]

export default function TrustBar() {
  return (
    <section className="trustbar">
      <div className="container">
        <div className="trustbar__row">
          {items.map((item, i) => (
            <Fragment key={item.text}>
              <div className="trustbar__item">
                <Icon name={item.icon} />
                {item.text}
              </div>
              {i < items.length - 1 && <span className="trustbar__dot" aria-hidden="true"></span>}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
