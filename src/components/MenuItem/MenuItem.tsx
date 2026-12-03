import { NavLink } from 'react-router'
import type { MenuVariant } from '../../types'

interface MenuItemProps {
  label: string
  href: string
  variant?: MenuVariant
}

const idle: Record<MenuVariant, string> = {
  header: 'text-teal-50/80 hover:text-white',
  footer: 'text-teal-100/80 hover:text-white',
}

/** One navigation entry: <li><a>…</a></li>. NavLink adds the active state via isActive. */
export default function MenuItem({ label, href, variant = 'header' }: MenuItemProps) {
  return (
    <li>
      <NavLink
        to={href}
        end={href === '/'}
        className={({ isActive }) => (isActive ? 'text-cyan-400 font-bold' : idle[variant])}
      >
        {label}
      </NavLink>
    </li>
  )
}
