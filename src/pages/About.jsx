import { Link } from 'react-router-dom'
import OrnamentDivider from '../components/OrnamentDivider'
import ImageBox from '../components/ImageBox'
import { aboutImages } from '../data/images'

const STATS = [
  { num: '50+', label: 'Years Established' },
  { num: '85+', label: 'Sweet Varieties' },
  { num: '10K+', label: 'Happy Families' },
]

const VALUES = [
  {
    icon: '🥛',
    title: 'Pure A2 Ghee Only',
    desc: 'We use only certified A2 desi cow ghee sourced directly from trusted Saurashtra farms. No dalda, no compromise — ever.',
  },
  {
    icon: '🌿',
    title: 'No Preservatives',
    desc: 'Every batch is prepared fresh each morning in small quantities. No artificial colours, no preservatives. What you taste is real.',
  },
  {
    icon: '👨‍🍳',
    title: 'Master Halwai',
    desc: 'Our head halwai Maheshbhai has 35+ years of experience, trained directly under our founder Sheth Govindbhai.',
  },
  {
    icon: '📜',
    title: 'Heritage Recipes',
    desc: 'Every recipe comes from our handwritten family cookbook — unchanged since 1972 and passed down across three generations.',
  },
  {
    icon: '🏺',
    title: 'Copper Kadhai',
    desc: 'We still use the same traditional copper kadhais that impart a unique depth of flavour you simply cannot replicate in steel.',
  },
  {
    icon: '🚚',
    title: 'Fresh Delivery',
    desc: 'Orders delivered the same day they are made. We never store, refrigerate or reheat our sweets before dispatch.',
  },
]

const TIMELINE = [
  { year: '1972', event: 'Sheth Govindbhai opens a tiny stall in Manek Chowk, Ahmedabad with one copper kadhai and a dream.' },
  { year: '1985', event: 'The shop relocates to Swastik Society as demand outgrows the stall. Second generation joins the kitchen.' },
  { year: '1999', event: 'Adadiya Pak becomes a city sensation; featured in the Ahmedabad Mirror food column.' },
  { year: '2008', event: 'Third generation introduces corporate gift hampers and online ordering for NRI customers.' },
  { year: '2024', event: 'Still running on the same recipes, the same copper kadhai, and the same uncompromising love.' },
]

export default function About() {
  return (
    <div>

      {/* ══════════════════ PAGE HEADER ══════════════════ */}
      <div className="bg-dark-brown pt-[70px] pb-14 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,150,10,0.1)_0%,transparent_70%)]" />
        <div className="relative z-10 pt-14">
          <span className="section-tag text-gold">🪷 Our Heritage</span>
          <h1 className="font-display text-cream font-black mt-2"
              style={{ fontSize: 'clamp(2.4rem,6vw,5rem)' }}>
            Three Generations of <br /><span className="text-gold">Sweet Legacy</span>
          </h1>
          <OrnamentDivider dark />
        </div>
      </div>

      {/* ══════════════════ STORY SECTION ══════════════════ */}
      <section className="max-w-7xl mx-auto px-5 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Image column */}
        <div className="relative">
          <ImageBox
            src={aboutImages.shopPortrait}
            alt="Our shop"
            emoji="🍯"
            gradient="from-saffron/30 to-gold/30"
            className="w-full aspect-[4/5] rounded-sm"
          />
          {/* Established badge */}
          <div className="absolute -bottom-5 -right-5 w-[110px] h-[110px] rounded-full
                          bg-dark-brown border-[3px] border-gold
                          flex flex-col items-center justify-center text-gold text-center shadow-xl">
            <span className="font-display text-3xl font-black leading-none">50+</span>
            <span className="font-body text-[0.5rem] tracking-[2px] uppercase leading-tight mt-0.5">Years of<br/>Mithai</span>
          </div>
          {/* Decorative corner frame */}
          <div className="absolute -top-3 -left-3 w-14 h-14 border-t-2 border-l-2 border-gold opacity-50" />
          <div className="absolute -bottom-3 -right-3 w-14 h-14 border-b-2 border-r-2 border-gold opacity-50 mr-2 mb-2" />
        </div>

        {/* Text column */}
        <div>
          <span className="section-tag">Our Story</span>
          <h2 className="font-display text-dark-brown mt-1" style={{ fontSize: 'clamp(1.9rem,3.5vw,2.8rem)' }}>
            Sweetness Born in the<br />
            <em className="text-saffron not-italic">Heart of Gujarat</em>
          </h2>
          <OrnamentDivider align="left" />

          <div className="font-body text-gray-600 text-base leading-[1.85] space-y-4">
            <p>
              It all began in <strong className="text-dark-brown">1972</strong>, when Sheth Govindbhai Laxmichand packed his copper kadhai,
              his grandmother's recipe book, and a dream — and opened a tiny stall in Ahmedabad's bustling
              Manek Chowk. The aroma of pure ghee and fresh Mohanthal drew people from five streets away.
            </p>
            <p>
              Today, three generations later, <strong className="text-dark-brown">Shree Laxmi Mithaiwala</strong> continues that same legacy —
              with the same copper kadhai, the same recipes, and the same unwavering belief that the best
              sweets are made with patience, love, and absolutely no compromises.
            </p>
            <p>
              Every batch is made fresh every morning. Every mithai uses A2 desi ghee. Every sweet is a memory in the making.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 my-8 py-7 border-y border-gold/20">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <span className="font-display text-saffron text-4xl font-black block leading-none">{s.num}</span>
                <span className="font-body text-gray-500 text-xs tracking-widest uppercase block mt-1">{s.label}</span>
              </div>
            ))}
          </div>

          <Link to="/contact" className="btn-primary">Visit Us Today</Link>
        </div>
      </section>

      {/* ══════════════════ TIMELINE ══════════════════ */}
      <section className="bg-dark-brown py-20 px-5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag text-gold">📜 Our Journey</span>
            <h2 className="font-display text-cream mt-1" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>
              Five Decades of <span className="text-gold">Sweetness</span>
            </h2>
            <OrnamentDivider dark />
          </div>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gold/25" />

            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <div key={item.year}
                     className={`flex items-start gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>

                  {/* Content box */}
                  <div className={`w-5/12 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="bg-mid-brown/40 border border-gold/15 rounded-sm p-5 inline-block">
                      <span className="font-display text-gold text-2xl font-bold block mb-1">{item.year}</span>
                      <p className="font-body text-gold-light/70 text-sm leading-relaxed">{item.event}</p>
                    </div>
                  </div>

                  {/* Centre dot */}
                  <div className="w-2/12 flex justify-center flex-shrink-0">
                    <div className="w-4 h-4 rounded-full bg-saffron border-2 border-gold mt-5 relative z-10" />
                  </div>

                  {/* Empty mirror side */}
                  <div className="w-5/12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ VALUES GRID ══════════════════ */}
      <section className="py-20 px-5 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="section-tag">✅ Our Promise</span>
          <h2 className="font-display text-dark-brown mt-1" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>
            The <em className="text-saffron not-italic">Laxmi</em> Guarantee
          </h2>
          <OrnamentDivider />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUES.map(v => (
            <div
              key={v.title}
              className="bg-white border border-gold/15 rounded-sm p-7
                         hover:shadow-[0_8px_30px_rgba(232,130,26,0.1)] hover:-translate-y-1
                         transition-all duration-300 text-center"
            >
              <span className="text-4xl block mb-4">{v.icon}</span>
              <h4 className="font-display text-dark-brown text-lg mb-2">{v.title}</h4>
              <p className="font-body text-gray-500 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════ CTA STRIP ══════════════════ */}
      <div className="bg-gradient-to-r from-saffron to-rose py-14 px-5 text-center">
        <h2 className="font-display text-white text-3xl mb-2">Taste the Legacy</h2>
        <p className="font-body text-white/80 tracking-widest uppercase text-xs mb-6">
          Walk in or order online — same freshness guaranteed
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/menu"    className="btn-outline border-white text-white hover:bg-white hover:text-saffron">Browse Menu</Link>
          <Link to="/contact" className="bg-white text-saffron font-body font-semibold text-sm tracking-widest uppercase px-9 py-3.5 hover:-translate-y-1 transition-transform duration-200"
                style={{ clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)' }}>
            Contact Us
          </Link>
        </div>
      </div>

    </div>
  )
}
