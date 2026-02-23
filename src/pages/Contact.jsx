import { useState } from 'react'
import OrnamentDivider from '../components/OrnamentDivider'
import ImageBox from '../components/ImageBox'
import { bannerImages } from '../data/images'

const CONTACT_DETAILS = [
  {
    icon: '📍',
    label: 'Visit Our Shop',
    lines: ['12, Swastik Society, Near Manek Chowk,', 'Ahmedabad – 380001, Gujarat'],
  },
  {
    icon: '📞',
    label: 'Call / WhatsApp',
    lines: ['+91 98765 43210', '+91 79 2650 1234'],
  },
  {
    icon: '📧',
    label: 'Email',
    lines: ['order@shreelaxmimithaiwala.com'],
  },
]

const HOURS = [
  { day: 'Monday – Friday', time: '8:00 AM – 9:00 PM' },
  { day: 'Saturday',        time: '7:00 AM – 10:00 PM' },
  { day: 'Sunday',          time: '8:00 AM – 8:00 PM' },
  { day: 'Festival Days',   time: '6:00 AM – 11:00 PM' },
]

const ENQUIRY_TYPES = [
  'Select enquiry type',
  'Bulk / Wholesale Order',
  'Wedding / Event Catering',
  'Corporate Gift Hampers',
  'Home Delivery Order',
  'Festival Special Order',
  'General Enquiry',
]

const QUANTITIES = [
  'Select estimated quantity',
  'Under 1 kg',
  '1 kg – 5 kg',
  '5 kg – 20 kg',
  '20 kg – 100 kg',
  '100 kg+ (Bulk)',
]

// ── Reusable input classes ──────────────────────────────────
const INPUT_BASE =
  'w-full px-4 py-3 border-[1.5px] border-gold/25 rounded-sm bg-gray-50 font-body text-sm text-dark-brown ' +
  'focus:outline-none focus:border-saffron focus:bg-white transition-colors duration-200'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    enquiry: '', date: '', quantity: '', message: '',
  })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // In a real project: send form data to your backend / email service here
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div>

      {/* ══════════════════ PAGE HEADER ══════════════════ */}
      <div className="bg-dark-brown pt-[70px] pb-14 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,150,10,0.08)_0%,transparent_70%)]" />
        <div className="relative z-10 pt-14">
          <span className="section-tag text-gold">📍 Reach Us</span>
          <h1 className="font-display text-cream font-black mt-2"
              style={{ fontSize: 'clamp(2.4rem,6vw,5rem)' }}>
            Let's Talk <span className="text-gold">Sweet</span>
          </h1>
          <OrnamentDivider dark />
          <p className="font-body text-gold-light/60 text-sm max-w-md mx-auto leading-relaxed">
            Whether you're planning a wedding, a puja, a corporate event — or just craving some mithai — we'd love to hear from you.
          </p>
        </div>
      </div>

      {/* ══════════════════ MAIN LAYOUT ══════════════════ */}
      <div className="max-w-7xl mx-auto px-5 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* ── LEFT: Info ── */}
        <div>
          {/* Shop image */}
          <ImageBox
            src={bannerImages.shopInterior}
            alt="Our shop interior"
            emoji="🏮"
            gradient="from-amber-100 to-orange-100"
            className="w-full h-64 rounded-sm mb-10"
          />

          {/* Contact details */}
          <div className="space-y-6 mb-10">
            {CONTACT_DETAILS.map(d => (
              <div key={d.label} className="flex gap-4 items-start">
                <div className="w-11 h-11 flex-shrink-0 rounded-full
                                bg-gradient-to-br from-saffron to-gold
                                flex items-center justify-center text-lg">
                  {d.icon}
                </div>
                <div>
                  <p className="font-body text-[0.7rem] tracking-[2px] uppercase font-semibold text-gray-400 mb-0.5">
                    {d.label}
                  </p>
                  {d.lines.map((line, i) => (
                    <p key={i} className="font-body text-dark-brown text-sm">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display text-dark-brown text-xl mb-3">Opening Hours</h3>
            <div className="border border-gold/20 rounded-sm overflow-hidden">
              {HOURS.map((h, i) => (
                <div
                  key={h.day}
                  className={`flex justify-between px-5 py-3 font-body text-sm
                              ${i % 2 === 0 ? 'bg-white' : 'bg-cream'}
                              ${i < HOURS.length - 1 ? 'border-b border-gold/10' : ''}`}
                >
                  <span className="text-gray-500">{h.day}</span>
                  <span className="font-medium text-dark-brown">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mt-8 h-44 rounded-sm border-2 border-dashed border-gold/25 bg-amber-50/50
                          flex flex-col items-center justify-center text-gray-400">
            <span className="text-3xl mb-2">🗺️</span>
            <span className="font-body text-xs tracking-widest uppercase">
              Manek Chowk, Ahmedabad
            </span>
            <span className="font-body text-[0.65rem] mt-1 text-gray-300">
              (Embed Google Map here)
            </span>
          </div>
        </div>

        {/* ── RIGHT: Form ── */}
        <div>
          <div className="bg-white border border-gold/20 rounded-sm p-8 shadow-[0_10px_50px_rgba(139,26,26,0.06)]">
            <h2 className="font-display text-dark-brown text-2xl mb-1">Send Us a Message</h2>
            <p className="font-body text-gray-400 text-sm tracking-wide mb-7">
              For bulk orders, event enquiries or just to say hello
            </p>

            {/* Success toast */}
            {submitted && (
              <div className="mb-5 bg-green-50 border border-green-200 text-green-700 px-5 py-3 rounded-sm font-body text-sm">
                ✅ Enquiry sent! We'll call you within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-[0.7rem] tracking-[2px] uppercase text-gray-400 font-semibold mb-1.5">
                    Your Name *
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Rameshbhai Patel"
                    className={INPUT_BASE}
                  />
                </div>
                <div>
                  <label className="block font-body text-[0.7rem] tracking-[2px] uppercase text-gray-400 font-semibold mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={INPUT_BASE}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block font-body text-[0.7rem] tracking-[2px] uppercase text-gray-400 font-semibold mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="hello@yourmail.com"
                  className={INPUT_BASE}
                />
              </div>

              {/* Enquiry type */}
              <div>
                <label className="block font-body text-[0.7rem] tracking-[2px] uppercase text-gray-400 font-semibold mb-1.5">
                  Purpose of Enquiry
                </label>
                <select name="enquiry" value={form.enquiry} onChange={handleChange} className={INPUT_BASE}>
                  {ENQUIRY_TYPES.map(t => <option key={t} value={t === ENQUIRY_TYPES[0] ? '' : t}>{t}</option>)}
                </select>
              </div>

              {/* Date + Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-[0.7rem] tracking-[2px] uppercase text-gray-400 font-semibold mb-1.5">
                    Preferred Delivery Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className={INPUT_BASE}
                  />
                </div>
                <div>
                  <label className="block font-body text-[0.7rem] tracking-[2px] uppercase text-gray-400 font-semibold mb-1.5">
                    Estimated Quantity
                  </label>
                  <select name="quantity" value={form.quantity} onChange={handleChange} className={INPUT_BASE}>
                    {QUANTITIES.map(q => <option key={q} value={q === QUANTITIES[0] ? '' : q}>{q}</option>)}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block font-body text-[0.7rem] tracking-[2px] uppercase text-gray-400 font-semibold mb-1.5">
                  Message / Special Requirements
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us what you're looking for — specific sweets, packaging requirements, dietary notes, custom branding..."
                  className={`${INPUT_BASE} resize-y min-h-[110px]`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-saffron to-rose text-white
                           font-body font-semibold text-sm tracking-[3px] uppercase rounded-sm
                           hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(232,130,26,0.4)]
                           transition-all duration-200 mt-2"
              >
                🍮 Send Enquiry
              </button>

              <p className="text-center font-body text-[0.7rem] text-gray-400 tracking-wide">
                We typically respond within 2–4 hours during shop hours.
              </p>
            </form>
          </div>
        </div>

      </div>
    </div>
  )
}
