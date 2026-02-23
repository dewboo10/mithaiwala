import { useState } from 'react'
import OrnamentDivider from '../components/OrnamentDivider'
import ImageBox from '../components/ImageBox'
import { CATEGORIES, MENU_ITEMS, TAG_MAP } from '../data/menuData'
import { menuItemImages } from '../data/images'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory)

  return (
    <div>

      {/* ══════════════════ PAGE HEADER ══════════════════ */}
      <div className="relative bg-dark-brown pt-[70px] pb-16 text-center overflow-hidden">
        {/* dot pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4A017' fill-opacity='1'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10 pt-14">
          <span className="section-tag text-gold">🍯 Our Offerings</span>
          <h1 className="font-display text-cream font-black mt-2"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}>
            The <span className="text-gold">Sweet</span> Menu
          </h1>
          <p className="font-body text-gold-light/50 tracking-[4px] uppercase text-xs mt-4">
            Pure Ghee &nbsp;•&nbsp; Handcrafted &nbsp;•&nbsp; No Preservatives
          </p>
          <OrnamentDivider dark symbol="🪷" />
        </div>
      </div>

      {/* ══════════════════ CATEGORY FILTER ══════════════════ */}
      <div className="sticky top-[70px] z-40 bg-cream border-b border-gold/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-5 py-3 flex gap-2 overflow-x-auto scrollbar-hide flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`
                shrink-0 px-4 py-2 text-xs font-body font-semibold tracking-[2px] uppercase
                border rounded-sm transition-all duration-200 whitespace-nowrap
                ${activeCategory === cat.key
                  ? 'bg-saffron border-saffron text-white'
                  : 'border-gold text-dark-brown hover:bg-saffron hover:border-saffron hover:text-white'}
              `}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* ══════════════════ ITEMS GRID ══════════════════ */}
      <div className="max-w-7xl mx-auto px-5 py-12 pb-20">

        {/* Category heading */}
        {activeCategory !== 'all' && (
          <div className="mb-8">
            <h2 className="font-display text-dark-brown text-2xl">
              {CATEGORIES.find(c => c.key === activeCategory)?.label}
            </h2>
            <div className="h-px w-20 bg-saffron mt-2" />
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400 font-body">No items found.</div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(item => (
            <MenuCard key={item.id} item={item} imgSrc={menuItemImages[item.id]} />
          ))}
        </div>
      </div>

      {/* ══════════════════ FOOTNOTE ══════════════════ */}
      <div className="bg-cream border-t border-gold/15 py-8 px-5 text-center">
        <p className="font-body text-gray-500 text-sm leading-relaxed">
          🌿 All items 100% vegetarian &nbsp;|&nbsp; Made fresh daily &nbsp;|&nbsp; Pure desi ghee only
        </p>
        <p className="font-body text-gray-400 text-xs mt-1">
          📦 Min. home delivery order: ₹500 &nbsp;•&nbsp; Free delivery above ₹1,500 within Ahmedabad
        </p>
      </div>

    </div>
  )
}

// ── Individual menu card ─────────────────────────────────────
function MenuCard({ item, imgSrc }) {
  return (
    <article
      className="bg-white border border-gold/15 rounded-sm overflow-hidden
                 flex flex-col hover:border-saffron hover:shadow-[4px_4px_24px_rgba(139,26,26,0.09)]
                 hover:translate-x-1 transition-all duration-250 group"
    >
      {/* Image */}
      <ImageBox
        src={imgSrc}
        alt={item.name}
        emoji={item.emoji}
        className="h-48 w-full"
        gradient="from-amber-50 to-orange-100"
      />

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Name */}
        <div className="mb-2">
          <h3 className="font-display text-dark-brown text-[1.15rem] leading-snug">{item.name}</h3>
          {item.nameGuj && (
            <p className="font-guj text-gold/60 text-sm">{item.nameGuj}</p>
          )}
        </div>

        {/* Description */}
        <p className="font-body text-gray-500 text-sm leading-relaxed mb-4 flex-1">{item.desc}</p>

        {/* Tags + Price row */}
        <div className="flex items-end justify-between gap-3 flex-wrap mt-auto pt-3 border-t border-gold/10">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map(tagKey => {
              const tag = TAG_MAP[tagKey]
              if (!tag) return null
              return (
                <span
                  key={tagKey}
                  className={`text-[0.62rem] font-semibold font-body tracking-wide px-2 py-0.5 rounded-full ${tag.color}`}
                >
                  {tag.label}
                </span>
              )
            })}
          </div>

          {/* Price */}
          <div className="text-right shrink-0">
            <span className="font-display text-saffron text-xl font-bold leading-none">{item.price}</span>
            <span className="block font-body text-gray-400 text-[0.68rem] tracking-wide uppercase mt-0.5">
              {item.unit}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
