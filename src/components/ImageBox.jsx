/**
 * ImageBox – displays an image or a styled emoji placeholder.
 *
 * Props:
 *   src        – image URL / import  (empty string triggers placeholder)
 *   alt        – alt text
 *   emoji      – fallback emoji shown when src is empty
 *   className  – additional Tailwind classes for the wrapper
 *   gradient   – Tailwind gradient classes for placeholder bg
 *                default: "from-amber-100 to-orange-100"
 *   imgClass   – classes applied to the <img> tag itself
 */
export default function ImageBox({
  src,
  alt = '',
  emoji = '🍮',
  className = '',
  gradient = 'from-amber-100 to-orange-100',
  imgClass = 'object-cover w-full h-full',
}) {
  const hasImage = Boolean(src)

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {hasImage ? (
        <img src={src} alt={alt} className={imgClass} />
      ) : (
        /* Placeholder – visible until you add a real image */
        <div
          className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${gradient}`}
          aria-label={alt || 'Image placeholder'}
        >
          <span className="text-6xl leading-none">{emoji}</span>
          <span className="mt-2 text-xs tracking-widest uppercase font-body text-amber-700 opacity-50">
            Add Image
          </span>
        </div>
      )}
    </div>
  )
}
