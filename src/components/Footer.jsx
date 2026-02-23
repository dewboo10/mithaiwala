import { NavLink } from 'react-router-dom'
import OrnamentDivider from './OrnamentDivider'

const QUICK_LINKS = [
  { to: '/',        label: 'Home' },
  { to: '/menu',    label: 'Our Menu' },
  { to: '/about',   label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

const POPULAR_SWEETS = [
  'Mohanthal', 'Kaju Katli', 'Basundi',
  'Adadiya Pak', 'Motichur Ladoo', 'Gift Boxes',
]

const SOCIAL_LINKS = [
  { label: 'FB',  icon: '📘', href: '#' },
  { label: 'IG',  icon: '📸', href: '#' },
  { label: 'WA',  icon: '🟢', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-brown text-cream">

      {/* ── Top rule ── */}
      <div className="h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-5 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="lg:col-span-1">
          <span className="font-guj text-gold text-base block mb-1 opacity-80">
            શ્રી લક્ષ્મી મઠ
          </span>
          <span className="font-display text-2xl font-bold text-gold block mb-3">
            Shree Laxmi Mithaiwala
          </span>
          <p className="font-body text-gold-light/60 text-sm leading-relaxed max-w-xs">
            Three generations of handcrafted Gujarati sweetness — made with pure ghee,
            ancient recipes, and a whole lot of love since 1972.
          </p>

          {/* Social */}
          <div className="flex gap-3 mt-5">
            {SOCIAL_LINKS.map(({ label, icon, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center
                           text-gold hover:bg-saffron hover:border-saffron transition-all duration-200 text-base"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-body text-xs font-semibold tracking-[3px] uppercase text-gold mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 list-none">
            {QUICK_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className="font-body text-gold-light/60 hover:text-saffron text-sm transition-colors duration-200"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular sweets */}
        <div>
          <h4 className="font-body text-xs font-semibold tracking-[3px] uppercase text-gold mb-4">
            Our Sweets
          </h4>
          <ul className="space-y-2 list-none">
            {POPULAR_SWEETS.map(sweet => (
              <li key={sweet}>
                <NavLink
                  to="/menu"
                  className="font-body text-gold-light/60 hover:text-saffron text-sm transition-colors duration-200"
                >
                  {sweet}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-body text-xs font-semibold tracking-[3px] uppercase text-gold mb-4">
            Find Us
          </h4>
          <ul className="space-y-3 list-none font-body text-sm text-gold-light/60 leading-relaxed">
            <li>📍 12, Swastik Society, Near Manek Chowk,<br />Ahmedabad – 380001, Gujarat</li>
            <li>📞 +91 98765 43210</li>
            <li>📧 order@shreelaxmimithaiwala.com</li>
            <li>🕐 Mon–Sun: 8 AM – 9 PM<br />Festivals: 6 AM – 11 PM</li>
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-gold/15 max-w-7xl mx-auto px-5 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
        <span className="font-body text-xs text-gold-light/40">
          © {new Date().getFullYear()} Shree Laxmi Mithaiwala. All rights reserved.
        </span>
        <span className="font-body text-xs text-saffron/70">
          Made with 🍯 &amp; Pure Ghee in Gujarat
        </span>
      </div>
    </footer>
  )
}
