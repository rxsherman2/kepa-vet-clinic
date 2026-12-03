import type { ReactNode } from 'react'
import type { IconName } from '../../types'

const glyphs: Record<IconName, ReactNode> = {
  paw: (
    <>
      <circle cx="5.5" cy="11" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="9.5" cy="6.5" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="6.5" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="11" r="1.8" fill="currentColor" stroke="none" />
      <path fill="currentColor" stroke="none" d="M12 12c-3 0-5 3-5 5.500 0 2 1.500 2.500 3 2.500 1 0 1.500-.5 2-.5s1 .5 2 .5c1.500 0 3-.5 3-2.500 0-2.500-2-5.500-5-5.500z" />
    </>
  ),
  stethoscope: (<><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path d="M8 15v1a6 6 0 0 0 12 0v-3" /><circle cx="20" cy="11" r="2" /></>),
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  scissors: (<><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4L8.1 15.900M14.500 14.500L20 20M8.100 8.100L12 12" /></>),
  tooth: <path d="M12 5.500C10.500 4 7 4 6 7c-.8 2.500.5 4.500 1 7 .5 3 1 6 2 6s1.200-3 2-3 1 3 2 3 1.500-3 2-6c.5-2.500 1.800-4.500 1-7-1-3-4.500-3-6-1.500z" />,
  activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  heart: <path d="M20.800 4.600a5.500 5.500 0 0 0-7.800 0L12 5.700l-1-1.100a5.500 5.500 0 0 0-7.800 7.800l1 1.100L12 21.200l7.800-7.700 1-1.100a5.500 5.500 0 0 0 0-7.800z" />,
  phone: <path d="M22 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.300 1.800.6 2.800.7a2 2 0 0 1 1.700 2z" />,
  mail: (<><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /><path d="M22 6l-10 7L2 6" /></>),
  'map-pin': (<><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>),
  clock: (<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>),
  'chevron-down': <path d="M6 9l6 6 6-6" />,
  external: <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />,
  home: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10" />,
  leaf: <path d="M11 20A7 7 0 0 1 9.800 6.100C15.500 5 17 4.500 19 2c1 2 2 4.200 2 8 0 5.500-4.800 10-10 10zM2 21c0-3 1.900-5.400 5.100-6C9.500 14.500 12 13 13 12" />,
  droplet: <path d="M12 2.700l5.700 5.600a8 8 0 1 1-11.400 0z" />,
  globe: (<><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.300 15.300 0 0 1 4 10 15.300 15.300 0 0 1-4 10 15.300 15.300 0 0 1-4-10 15.300 15.300 0 0 1 4-10z" /></>),
  menu: <path d="M3 12h18M3 6h18M3 18h18" />,
  close: <path d="M18 6L6 18M6 6l12 12" />,
}

interface IconProps {
  name: IconName
  size?: number
  className?: string
}

/** Decorative inline SVG icon (hidden from screen readers; put the meaning in text next to it). */
export default function Icon({ name, size = 20, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {glyphs[name]}
    </svg>
  )
}
