import { useEffect, useState } from 'react'
import './Navbar.css'
import { useShop } from '../shop/context'

const links = [
  { label: 'Home', href: '#top' },
  { label: 'Shop', href: '#blush' },
  { label: 'Offers', href: '#offers' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const { openCart, count } = useShop()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'is-scrolled' : ''}`} aria-label="Main">
      <a href="#top" className="nav__logo">
        LUMÉA
      </a>

      <ul className="nav__links">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>

      <button className="nav__bag" onClick={openCart} aria-label={`Open bag, ${count} items`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8z" />
          <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
        </svg>
        {count > 0 && <b key={count}>{count}</b>}
      </button>
    </nav>
  )
}
