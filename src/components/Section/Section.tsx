import type { ReactNode } from 'react'
import Title from '../Title/Title'
import Text from '../Text/Text'

interface SectionProps {
  title: string
  subtitle?: string
  children: ReactNode
  tinted?: boolean
  id?: string
}

/** Semantic block with a heading. */
export default function Section({ title, subtitle, children, tinted = false, id }: SectionProps) {
  const headingId = `${id ?? title.toLowerCase().replace(/\W+/g, '-')}-title`
  return (
    <section id={id} aria-labelledby={headingId} className={tinted ? 'bg-teal-50' : ''}>
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <Title id={headingId} className="max-w-2xl">{title}</Title>
        {subtitle && <Text variant="muted" className="mt-3 max-w-2xl">{subtitle}</Text>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}
