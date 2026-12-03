import MenuItem from '../MenuItem/MenuItem'
import type { MenuItemData, MenuVariant } from '../../types'

interface MenuProps {
  items: MenuItemData[]
  variant?: MenuVariant
  label: string
  className?: string
}

/** List of links. Used in Header and Footer with different item sets. */
export default function Menu({ items, variant = 'header', label, className = '' }: MenuProps) {
  return (
    <nav aria-label={label}>
      <ul className={`flex gap-x-6 gap-y-3 ${className}`}>
        {items.map((item) => (
          <MenuItem key={item.href} label={item.label} href={item.href} variant={variant} />
        ))}
      </ul>
    </nav>
  )
}
