import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/',        label: 'Home' },
  { to: '/menu',    label: 'Menu' },
  { to: '/about',   label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const { pathname } = useLocation()

  // Detect scroll so we can add a subtle shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300
        bg-dark-brown border-b-2 border-gold
        ${scrolled ? 'shadow-[0_4px_30px_rgba(0,0,0,0.4)]' : ''}`}
    >
      <nav className="max-w-7xl mx-auto px-5 h-[70px] flex items-center justify-between">

        {/* ── Logo ── */}
        <NavLink to="/" className="flex flex-col leading-none group">
          <span className="font-guj text-gold text-sm tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
            શ્રી લક્ષ્મી મઠ
          </span>
          <span className="font-display text-cream text-xl font-bold group-hover:text-gold transition-colors">
            Shree Laxmi Mithaiwala
          </span>
        </NavLink>

        {/* ── Desktop links ── */}
        <ul className="hidden md:flex gap-8 items-center list-none">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `relative font-body text-sm font-semibold tracking-[2.5px] uppercase pb-1 transition-colors duration-200
                   after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-saffron after:transition-[width] after:duration-300
                   ${isActive
                     ? 'text-saffron after:w-full'
                     : 'text-gold-light hover:text-saffron after:w-0 hover:after:w-full'
                   }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink
              to="/contact"
              className="btn-primary text-xs py-2.5 px-6 no-underline"
            >
              Order Now
            </NavLink>
          </li>
        </ul>

        {/* ── Mobile hamburger ── */}
        <button
          className="md:hidden text-gold-light p-2 rounded focus:outline-none"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </nav>

      {/* ── Mobile dropdown ── */}
      {menuOpen && (
        <div className="md:hidden bg-dark-brown border-t border-gold/20 px-5 pb-5">
          <ul className="flex flex-col gap-3 pt-4 list-none">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `block font-body text-sm font-semibold tracking-[2px] uppercase py-2 border-b border-gold/10
                     ${isActive ? 'text-saffron' : 'text-gold-light'}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <NavLink to="/contact" className="btn-primary text-xs py-2.5 px-6 block text-center">
                Order Now
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
