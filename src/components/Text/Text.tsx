import type { ReactNode } from 'react'
import type { TextVariant } from '../../types'

const variants: Record<TextVariant, string> = {
  body: 'text-base leading-relaxed',
  lead: 'text-lg md:text-xl leading-relaxed',
  muted: 'text-base leading-relaxed text-teal-950/65',
  small: 'text-sm leading-relaxed',
}

interface TextProps {
  children: ReactNode
  variant?: TextVariant
  as?: 'p' | 'span'
  className?: string
}

export default function Text({ children, variant = 'body', as: Tag = 'p', className = '' }: TextProps) {
  return <Tag className={`${variants[variant]} ${className}`}>{children}</Tag>
}
