import { Link } from 'react-router'
import Icon from '../Icon/Icon'

interface LogoProps {
  text: string
  href?: string
}

export default function Logo({ text, href = '/' }: LogoProps) {
  return (
    <Link to={href} className="flex items-center gap-2 text-xl font-extrabold text-white" style={{ fontFamily: 'var(--font-display, inherit)' }}>
      <span className="grid size-9 place-items-center rounded-xl bg-amber-300 text-teal-950">
        <Icon name="paw" size={22} />
      </span>
      {text}
    </Link>
  )
}
