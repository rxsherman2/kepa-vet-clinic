import { useState } from 'react'

// Shown when a remote photo cannot be loaded.
const fallback =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#ccfbf1"/><text x="400" y="260" font-size="28" text-anchor="middle" fill="#115e59" font-family="sans-serif">Photo unavailable</text></svg>',
  )

interface ImageProps {
  src: string
  alt: string
  className?: string
  priority?: boolean
}

/** <img> with a mandatory alt text, lazy loading by default and a fallback on error. */
export default function Image({ src, alt, className = '', priority = false }: ImageProps) {
  const [failed, setFailed] = useState(false)
  return (
    <img
      src={failed ? fallback : src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
