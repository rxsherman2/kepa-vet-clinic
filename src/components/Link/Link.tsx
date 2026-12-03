import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router'
import Icon from '../Icon/Icon'

interface LinkProps {
  to: string
  children: ReactNode
  external?: boolean
  className?: string
}

const base = 'inline-flex items-center gap-1 font-semibold text-teal-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-teal-600'

/** Styled link: client-side navigation for internal paths, new tab for external ones. */
export default function Link({ to, children, external = false, className = '' }: LinkProps) {
  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={`${base} ${className}`}>
        {children}
        <Icon name="external" size={16} />
      </a>
    )
  }
  return (
    <RouterLink to={to} className={`${base} ${className}`}>
      {children}
    </RouterLink>
  )
}
