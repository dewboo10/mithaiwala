/**
 * ============================================================
 *  MENU DATA  –  Edit this file to update your sweet listings
 * ============================================================
 *
 *  Each item has:
 *    id         – matches a key in  src/data/images.js → menuItemImages
 *    name       – display name
 *    nameGuj    – Gujarati script name (optional)
 *    category   – used by filter buttons (see CATEGORIES below)
 *    desc       – short description shown on card
 *    price      – string, e.g. "₹480"
 *    unit       – string, e.g. "per 500g"
 *    tags       – array of tag keys (see TAG_MAP below)
 *    emoji      – fallback when no image is provided
 * ============================================================
 */

export const CATEGORIES = [
  { key: 'all',      label: 'All Sweets' },
  { key: 'gujarati', label: 'Gujarati Specials' },
  { key: 'mithai',   label: 'Mithai & Barfi' },
  { key: 'ladoo',    label: 'Ladoo' },
  { key: 'halwa',    label: 'Halwa' },
  { key: 'seasonal', label: 'Seasonal' },
  { key: 'gifts',    label: 'Gift Boxes' },
]

export const TAG_MAP = {
  veg:        { label: '🌿 Veg',            color: 'bg-green-100 text-green-700' },
  bestseller: { label: '⭐ Bestseller',      color: 'bg-amber-100 text-amber-700' },
  premium:    { label: '💎 Premium',         color: 'bg-purple-100 text-purple-700' },
  seasonal:   { label: '❄️ Seasonal',        color: 'bg-sky-100 text-sky-700' },
  festive:    { label: '🎉 Festive',         color: 'bg-rose-100 text-rose-700' },
  guj:        { label: 'Gujarat Special',    color: 'bg-orange-100 text-orange-700' },
  corporate:  { label: '🏢 Corporate',       color: 'bg-slate-100 text-slate-600' },
}

export const MENU_ITEMS = [
  // ── GUJARATI SPECIALS ──────────────────────────────────────
  {
    id: 'mohanthal',
    name: 'Mohanthal',
    nameGuj: 'મોહનથાળ',
    category: 'gujarati',
    desc: 'Classic Gujarati besan fudge slow-cooked in pure desi ghee with saffron & cardamom. A festival staple since generations.',
    price: '₹480',
    unit: 'per 500g',
    tags: ['veg', 'bestseller', 'guj'],
    emoji: '🍮',
  },
  {
    id: 'adadiya_pak',
    name: 'Adadiya Pak',
    nameGuj: 'અડદિયા પાક',
    category: 'gujarati',
    desc: 'Traditional Gujarati winter special made from urad dal, pure ghee, dry fruits & warming spices. Grandma\'s recipe, unchanged.',
    price: '₹560',
    unit: 'per 500g',
    tags: ['veg', 'seasonal', 'guj'],
    emoji: '🌰',
  },
  {
    id: 'basundi',
    name: 'Basundi',
    nameGuj: 'બાસુંદી',
    category: 'gujarati',
    desc: 'Silky condensed milk dessert enriched with saffron strands, crushed pistachios & fragrant cardamom.',
    price: '₹320',
    unit: 'per 500g',
    tags: ['veg', 'bestseller', 'guj'],
    emoji: '🥛',
  },
  {
    id: 'sutar_feni',
    name: 'Sutar Feni',
    nameGuj: 'સુતર ફેણી',
    category: 'gujarati',
    desc: 'Hair-thin thread sweets spun from refined flour & ghee — light, crispy, melt-in-mouth. A rare Gujarati festive classic.',
    price: '₹380',
    unit: 'per 250g',
    tags: ['veg', 'guj', 'festive'],
    emoji: '🧇',
  },
  {
    id: 'shrikhand',
    name: 'Shrikhand',
    nameGuj: 'શ્રીખંડ',
    category: 'gujarati',
    desc: 'Strained thick yoghurt sweetened with sugar, saffron & cardamom. Served chilled. Perfect with puri.',
    price: '₹280',
    unit: 'per 500g',
    tags: ['veg', 'bestseller', 'guj'],
    emoji: '🟡',
  },

  // ── MITHAI & BARFI ─────────────────────────────────────────
  {
    id: 'kaju_katli',
    name: 'Kaju Katli',
    nameGuj: 'કાજુ કતલી',
    category: 'mithai',
    desc: 'Silver-foiled diamond-cut cashew barfi — silky smooth, melt-in-your-mouth perfection. The ultimate gifting sweet.',
    price: '₹920',
    unit: 'per 500g',
    tags: ['veg', 'bestseller', 'premium'],
    emoji: '💎',
  },
  {
    id: 'chocolate_barfi',
    name: 'Chocolate Barfi',
    nameGuj: 'ચૉકલેટ બરફી',
    category: 'mithai',
    desc: 'Rich dark cocoa barfi blended with khoya and topped with edible silver vark. Modern twist on tradition.',
    price: '₹580',
    unit: 'per 500g',
    tags: ['veg'],
    emoji: '🟤',
  },
  {
    id: 'gulkand_barfi',
    name: 'Gulkand Barfi',
    nameGuj: 'ગુલકંદ બરફી',
    category: 'mithai',
    desc: 'Rose-flavoured khoya barfi with a hidden gulkand filling — fragrant, floral, unforgettable.',
    price: '₹520',
    unit: 'per 500g',
    tags: ['veg', 'festive'],
    emoji: '🌹',
  },
  {
    id: 'kala_jamun',
    name: 'Kala Jamun',
    nameGuj: 'કાળા જામ',
    category: 'mithai',
    desc: 'Slow-fried dark gulab jamun with a khoya-stuffed centre, soaked in cardamom & rose sugar syrup.',
    price: '₹380',
    unit: 'per 500g',
    tags: ['veg', 'bestseller'],
    emoji: '🟣',
  },

  // ── LADOO ──────────────────────────────────────────────────
  {
    id: 'motichur_ladoo',
    name: 'Motichur Ladoo',
    nameGuj: 'મોતીચૂર લાડુ',
    category: 'ladoo',
    desc: 'Tiny boondi pearls fried in ghee and pressed into saffron-scented golden spheres. Festival essential.',
    price: '₹420',
    unit: 'per 500g',
    tags: ['veg', 'bestseller'],
    emoji: '🟠',
  },
  {
    id: 'besan_ladoo',
    name: 'Besan Ladoo',
    nameGuj: 'બેસણ લાડુ',
    category: 'ladoo',
    desc: 'Slow-roasted chickpea flour with pure ghee, sugar & green cardamom — rich, nutty and deeply satisfying.',
    price: '₹340',
    unit: 'per 500g',
    tags: ['veg'],
    emoji: '🟡',
  },
  {
    id: 'nariyal_ladoo',
    name: 'Nariyal Ladoo',
    nameGuj: 'નારિયળ લાડુ',
    category: 'ladoo',
    desc: 'Fresh-grated coconut ladoos with khoya, rose water & a hint of saffron. Light, fragrant & moist.',
    price: '₹360',
    unit: 'per 500g',
    tags: ['veg', 'guj'],
    emoji: '⚪',
  },

  // ── HALWA ──────────────────────────────────────────────────
  {
    id: 'gajar_halwa',
    name: 'Gajar Halwa',
    nameGuj: 'ગાજરનો હળવો',
    category: 'halwa',
    desc: 'Slow-cooked red carrots in full-fat milk, pure ghee & sugar, garnished with cashews & raisins. Winter comfort at its finest.',
    price: '₹380',
    unit: 'per 500g',
    tags: ['veg', 'bestseller', 'seasonal'],
    emoji: '🥕',
  },
  {
    id: 'moong_dal_halwa',
    name: 'Moong Dal Halwa',
    nameGuj: 'મૂગ દાળ હળવો',
    category: 'halwa',
    desc: 'Roasted split moong dal in pure ghee with saffron milk, cardamom & blanched almonds. A royal Rajasthani classic.',
    price: '₹440',
    unit: 'per 500g',
    tags: ['veg', 'bestseller'],
    emoji: '🍮',
  },
  {
    id: 'atte_ka_halwa',
    name: 'Atte Ka Halwa',
    nameGuj: 'આટાનો હળવો',
    category: 'halwa',
    desc: 'Whole wheat halwa roasted in ghee until golden, sweetened with jaggery & garnished with mixed dry fruits.',
    price: '₹320',
    unit: 'per 500g',
    tags: ['veg'],
    emoji: '🟤',
  },

  // ── SEASONAL ───────────────────────────────────────────────
  {
    id: 'ghevar',
    name: 'Ghevar',
    nameGuj: 'ઘેવર',
    category: 'seasonal',
    desc: 'Lacy honeycomb disc of fried flour soaked in sugar syrup and topped with malai rabri. Teej & Raksha Bandhan special.',
    price: '₹450',
    unit: 'per piece',
    tags: ['veg', 'festive'],
    emoji: '🎊',
  },
  {
    id: 'puran_poli',
    name: 'Puran Poli',
    nameGuj: 'પૂરણ પોળી',
    category: 'seasonal',
    desc: 'Soft whole-wheat flatbread stuffed with a sweet chana dal & jaggery filling. A Gujarati-Maharashtrian festival favourite.',
    price: '₹280',
    unit: 'per 6 pcs',
    tags: ['veg', 'festive', 'guj'],
    emoji: '🌾',
  },

  // ── GIFT BOXES ─────────────────────────────────────────────
  {
    id: 'gift_standard',
    name: 'Standard Gift Box',
    nameGuj: 'ભેટ પ્રસ્તુત',
    category: 'gifts',
    desc: '500g curated assortment of Gujarati sweets in a premium kraft box with ribbon. Perfect for any occasion.',
    price: '₹799',
    unit: 'per box',
    tags: ['veg', 'bestseller'],
    emoji: '🎁',
  },
  {
    id: 'gift_diwali',
    name: 'Diwali Grand Box',
    nameGuj: 'દિવાળી ભેટ',
    category: 'gifts',
    desc: '1 kg premium selection — Kaju Katli, Mohanthal, Motichur Ladoo & seasonal sweets in a handcrafted gift box with diyas.',
    price: '₹1,499',
    unit: 'per box',
    tags: ['veg', 'festive', 'premium'],
    emoji: '🏮',
  },
  {
    id: 'gift_corporate',
    name: 'Corporate Hamper',
    nameGuj: 'કૉર્પૉરેટ ભેટ',
    category: 'gifts',
    desc: '2 kg curated hamper with custom logo branding, premium packaging & a personalised card. Minimum 10 units.',
    price: '₹2,499',
    unit: 'per hamper',
    tags: ['veg', 'corporate'],
    emoji: '👑',
  },
]
