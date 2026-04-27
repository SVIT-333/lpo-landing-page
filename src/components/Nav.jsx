import { useState, useEffect } from 'react'
import Icon from './Icon'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={'nav' + (scrolled ? ' is-scrolled' : '')}>
      <div className="container nav__inner">
        <a href="#" className="nav__brand">
          <div className="nav__mark">SV</div>
          <div className="nav__wordmark">STAFFVIRTUAL</div>
        </a>
        <div className="nav__right">
          <a href="tel:+17862927500" className="nav__phone">
            <Icon name="phone" />
            +1 (786) 292-7500
          </a>
          <a href="#assessment" className="btn btn--primary btn--sm">
            Schedule Strategy Call
            <Icon name="arrow-right" />
          </a>
        </div>
      </div>
    </nav>
  )
}
