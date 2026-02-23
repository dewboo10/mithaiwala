/**
 * OrnamentDivider – decorative line with centre symbol
 * Props:
 *   symbol  – emoji or string in the centre  (default: '🪷')
 *   dark    – if true, use gold-on-dark styling
 *   align   – 'center' | 'left'  (default: 'center')
 */
export default function OrnamentDivider({ symbol = '🪷', dark = false, align = 'center' }) {
  const lineColor = dark ? 'bg-gold opacity-30' : 'bg-gold'
  const justify   = align === 'left' ? 'justify-start' : 'justify-center'

  return (
    <div className={`flex items-center gap-4 my-5 ${justify}`}>
      <div className={`w-14 h-px ${lineColor}`} />
      <span className="text-lg leading-none">{symbol}</span>
      {align !== 'left' && <div className={`w-14 h-px ${lineColor}`} />}
    </div>
  )
}
