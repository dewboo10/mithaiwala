import { Link } from 'react-router-dom'
import OrnamentDivider from '../components/OrnamentDivider'
import ImageBox from '../components/ImageBox'
import { heroImages, featuredImages, bannerImages } from '../data/images'

// ── Marquee strip items ──────────────────────────────────────
const MARQUEE_ITEMS = [
  '🍮 Mohanthal', '💎 Kaju Katli', '🟠 Motichur Ladoo',
  '🎊 Ghevar',    '🥛 Basundi',    '🟡 Shrikhand',
  '🌾 Puran Poli','🌰 Adadiya Pak','🍯 Mohanthal',
]

// ── Featured cards ───────────────────────────────────────────
const FEATURED = [
  {
    key:    'card1',
    tag:    '⭐ Bestseller',
    name:   'Mohanthal',
    nameGuj:'મોહનથાળ',
    desc:   'Classic Gujarati besan fudge slow-cooked in pure desi ghee with saffron & cardamom.',
    price:  '₹480',
    unit:   '/ 500g',
    emoji:  '🍮',
    gradient: 'from-amber-100 to-orange-100',
  },
  {
    key:    'card2',
    tag:    '💎 Premium',
    name:   'Kaju Katli',
    nameGuj:'કાજુ કતલી',
    desc:   'Silver-foiled diamond-cut cashew barfi — silky smooth and melt-in-your-mouth perfection.',
    price:  '₹920',
    unit:   '/ 500g',
    emoji:  '💎',
    gradient: 'from-purple-50 to-violet-100',
  },
  {
    key:    'card3',
    tag:    '🔥 Must Try',
    name:   'Adadiya Pak',
    nameGuj:'અડદિયા પાક',
    desc:   'Authentic Gujarati winter special — urad dal laced with dry fruits & warming spices.',
    price:  '₹560',
    unit:   '/ 500g',
    emoji:  '🌰',
    gradient: 'from-orange-50 to-yellow-100',
  },
]

// ── Testimonials ─────────────────────────────────────────────
const TESTIMONIALS = [
  {
    text:   'The Mohanthal here reminds me of what my nani used to make in Ahmedabad. Genuine taste, zero shortcuts. We order for every puja and festival!',
    name:   'Priya Shah',
    avatar: 'P',
    stars:  5,
  },
  {
    text:   'Ordered 5 kg of Kaju Katli for my daughter\'s wedding. Everyone asked where it came from — couldn\'t believe it wasn\'t from Gujarat itself!',
    name:   'Rameshbhai Patel',
    avatar: 'R',
    stars:  5,
  },
  {
    text:   'The Adadiya Pak is outstanding — exactly the right balance of ghee and spice. A must-have every winter. My whole family is hooked!',
    name:   'Mansi Desai',
    avatar: 'M',
    stars:  5,
  },
]

// ── Why Us ───────────────────────────────────────────────────
const WHY_US = [
  { icon: '🥛', title: 'Pure A2 Ghee',       desc: 'Certified A2 desi cow ghee from Saurashtra farms — no dalda, ever.' },
  { icon: '🌿', title: 'No Preservatives',    desc: 'Made fresh daily in small batches. No artificial colours or additives.' },
  { icon: '👨‍🍳', title: 'Master Halwai',     desc: '35+ years of experience, trained directly by our founder.' },
  { icon: '📜', title: 'Heritage Recipes',    desc: 'Handwritten recipe book from 1972 — unchanged across three generations.' },
]

export default function Home() {
  return (
    <div>

      {/* ══════════════════ HERO ══════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-dark-brown">

        {/* Background image or gradient */}
        {heroImages.background ? (
          <div className="absolute inset-0">
            <img
              src={heroImages.background}
              alt="Shop background"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-dark-brown/70 via-dark-brown/40 to-dark-brown/80" />
          </div>
        ) : (
          /* Fallback gradient when no image */
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(232,130,26,0.22)_0%,transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(200,150,10,0.18)_0%,transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_80%,rgba(139,26,26,0.28)_0%,transparent_60%)]" />
          </div>
        )}

        {/* SVG Mandala */}
        <svg
          className="absolute w-[680px] h-[680px] top-1/2 left-1/2 opacity-[0.05] animate-spin-slow pointer-events-none"
          style={{ transform: 'translate(-50%, -50%)' }}
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {[95,80,65,50,35,20].map(r => (
            <circle key={r} cx="100" cy="100" r={r} stroke="#D4A017" strokeWidth="0.4" />
          ))}
          {[[100,5,100,195],[5,100,195,100],[32,32,168,168],[168,32,32,168],
            [17,62,183,138],[62,17,138,183],[183,62,17,138],[138,17,62,183]].map((d, i) => (
            <line key={i} x1={d[0]} y1={d[1]} x2={d[2]} y2={d[3]} stroke="#D4A017" strokeWidth="0.4" />
          ))}
          <ellipse cx="100" cy="22" rx="7" ry="15" fill="#D4A017" opacity="0.6" />
          <ellipse cx="100" cy="178" rx="7" ry="15" fill="#D4A017" opacity="0.6" />
          <ellipse cx="22" cy="100" rx="15" ry="7" fill="#D4A017" opacity="0.6" />
          <ellipse cx="178" cy="100" rx="15" ry="7" fill="#D4A017" opacity="0.6" />
        </svg>

        {/* Floating emojis */}
        {[
          { e:'🍯', top:'14%', left:'7%',  delay:'0s',   size:'text-4xl' },
          { e:'🪔', top:'18%', right:'9%', delay:'2s',   size:'text-3xl' },
          { e:'🌸', top:'55%', left:'4%',  delay:'4s',   size:'text-3xl' },
          { e:'🎊', bottom:'18%',right:'7%',delay:'1.5s',size:'text-3xl' },
          { e:'✨', top:'38%', left:'2%',  delay:'3s',   size:'text-2xl' },
          { e:'✨', top:'42%', right:'2%', delay:'5s',   size:'text-2xl' },
        ].map((f, i) => (
          <span
            key={i}
            className={`absolute ${f.size} animate-float opacity-30 pointer-events-none select-none`}
            style={{ top: f.top, left: f.left, right: f.right, bottom: f.bottom, animationDelay: f.delay }}
          >
            {f.e}
          </span>
        ))}

        {/* Hero content */}
        <div className="relative z-10 text-center px-5 pt-28 pb-16 animate-fade-up">
          <span className="inline-block bg-gradient-to-r from-saffron to-rose text-white text-xs tracking-[4px] uppercase font-semibold px-5 py-2 mb-6">
            🪔 Gujarat's Finest Mithai Since 1972
          </span>

          <p className="font-guj text-gold text-xl mb-2 opacity-80 block">
            આપણી મઠ, આપણો ગર્વ
          </p>

          <h1 className="font-display font-black text-cream leading-[0.92] tracking-tight"
              style={{ fontSize: 'clamp(3.2rem, 9vw, 7rem)' }}>
            Sweets That<br />
            <span className="bg-gradient-to-r from-saffron to-gold bg-clip-text text-transparent">
              Tell Stories.
            </span>
          </h1>

          <OrnamentDivider dark />

          <p className="font-body text-gold-light/70 text-sm tracking-[3px] uppercase mb-8">
            Handcrafted &nbsp;•&nbsp; Pure Ghee &nbsp;•&nbsp; Authentic Recipes
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/menu" className="btn-primary">Explore Menu</Link>
            <Link to="/contact" className="btn-outline">Order Now</Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
          <span className="text-gold-light text-xs tracking-widest uppercase font-body">Scroll</span>
          <div className="w-px h-10 bg-gold animate-bounce" />
        </div>
      </section>

      {/* ══════════════════ MARQUEE STRIP ══════════════════ */}
      <div className="bg-gradient-to-r from-saffron to-gold py-4 overflow-hidden whitespace-nowrap">
        <div className="inline-flex gap-10 animate-marquee font-body font-semibold tracking-[3px] uppercase text-sm text-dark-brown/80">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="shrink-0">{item}</span>
          ))}
        </div>
      </div>

      {/* ══════════════════ FEATURED SPECIALS ══════════════════ */}
      <section className="py-24 px-5 max-w-7xl mx-auto rangoli-overlay">
        <div className="text-center mb-14">
          <span className="section-tag">⭐ Our Signature Collection</span>
          <h2 className="font-display text-dark-brown" style={{ fontSize: 'clamp(2rem,5vw,3.2rem)' }}>
            Made with <em className="text-saffron not-italic">Love & Pure Ghee</em>
          </h2>
          <OrnamentDivider />
          <p className="text-gray-500 font-body max-w-lg mx-auto leading-relaxed text-base">
            Every piece crafted by our master halwai using generations-old Gujarati recipes —
            no shortcuts, no preservatives, no compromise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED.map(card => (
            <div
              key={card.key}
              className="bg-white border border-gold/20 rounded-sm overflow-hidden
                         group hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(139,26,26,0.12)]
                         transition-all duration-300 relative"
            >
              {/* top accent bar */}
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-saffron to-gold
                              scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />

              {/* Card image */}
              <ImageBox
                src={featuredImages[card.key]}
                alt={card.name}
                emoji={card.emoji}
                gradient={card.gradient}
                className="h-52 w-full"
              />

              <div className="p-6">
                <span className="font-body text-[0.65rem] tracking-[3px] uppercase text-saffron font-semibold">
                  {card.tag}
                </span>
                <h3 className="font-display text-dark-brown text-xl mt-1 mb-0.5">{card.name}</h3>
                <p className="font-guj text-gold/70 text-sm mb-2">{card.nameGuj}</p>
                <p className="font-body text-gray-500 text-sm leading-relaxed mb-4">{card.desc}</p>
                <p className="font-display text-saffron text-xl font-bold">
                  {card.price}
                  <span className="font-body text-gray-400 text-sm font-normal ml-1">{card.unit}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/menu" className="btn-primary">View Full Menu →</Link>
        </div>
      </section>

      {/* ══════════════════ WHY US ══════════════════ */}
      <section className="bg-cream border-y border-gold/20 py-20 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-tag">🪷 Our Promise</span>
            <h2 className="font-display text-dark-brown" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>
              The <em className="text-saffron not-italic">Laxmi</em> Guarantee
            </h2>
            <OrnamentDivider />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map(item => (
              <div
                key={item.title}
                className="bg-white border border-gold/15 p-7 text-center rounded-sm
                           hover:shadow-[0_8px_30px_rgba(232,130,26,0.1)] transition-shadow duration-300"
              >
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h4 className="font-display text-dark-brown text-lg mb-2">{item.title}</h4>
                <p className="font-body text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ FESTIVAL BANNER ══════════════════ */}
      <section className="relative overflow-hidden py-24 px-5 text-center bg-dark-brown">
        {bannerImages.festivalBanner ? (
          <div className="absolute inset-0">
            <img src={bannerImages.festivalBanner} alt="Festival" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-dark-brown/70" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,150,10,0.12)_0%,transparent_70%)]" />
        )}
        {/* Decorative huge emojis */}
        <span className="absolute text-[15rem] opacity-[0.04] top-1/2 left-[8%] -translate-y-1/2 pointer-events-none select-none">🎊</span>
        <span className="absolute text-[15rem] opacity-[0.04] top-1/2 right-[8%] -translate-y-1/2 pointer-events-none select-none">🪔</span>

        <div className="relative z-10">
          <span className="section-tag text-gold">🎉 Seasonal Special</span>
          <h2 className="font-display text-cream mt-2" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}>
            Diwali Gift Boxes&nbsp;
            <span className="text-gold">Now Available!</span>
          </h2>
          <p className="font-body text-gold-light/60 tracking-widest uppercase text-sm mt-3 mb-8">
            Assorted Gujarati sweets &nbsp;•&nbsp; Beautifully packed &nbsp;•&nbsp; Bulk orders welcome
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-primary">Order Gift Boxes</Link>
            <Link to="/menu"    className="btn-outline">See What's Inside</Link>
          </div>
        </div>
      </section>

      {/* ══════════════════ TESTIMONIALS ══════════════════ */}
      <section className="py-24 px-5 bg-[#FDFAF4] border-t border-gold/15">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag">💬 Customer Love</span>
            <h2 className="font-display text-dark-brown" style={{ fontSize: 'clamp(1.8rem,4vw,3rem)' }}>
              What Our <em className="text-saffron not-italic">Customers Say</em>
            </h2>
            <OrnamentDivider symbol="🌸" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-white border border-gold/15 rounded-sm p-7 relative">
                <span className="absolute -top-3 left-5 font-display text-5xl text-saffron/25 leading-none select-none">
                  "
                </span>
                <p className="font-body text-gray-500 text-sm leading-relaxed italic mb-5">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-saffron to-gold flex items-center justify-center
                                  font-display text-white font-bold text-lg flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-body font-semibold text-dark-brown text-sm">{t.name}</div>
                    <div className="text-gold text-xs">{'★'.repeat(t.stars)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
