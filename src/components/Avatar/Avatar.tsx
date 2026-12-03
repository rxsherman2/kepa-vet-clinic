import Image from '../Image/Image'

interface AvatarProps {
  name: string
  initials: string
  src?: string
  size?: number
}

export default function Avatar({ name, initials, src, size = 64 }: AvatarProps) {
  const style = { width: size, height: size }
  if (src) {
    return <Image src={src} alt={name} className="rounded-full object-cover" />
  }
  return (
    <span
      role="img"
      aria-label={name}
      style={style}
      className="grid shrink-0 place-items-center rounded-full bg-teal-900 font-bold text-amber-300"
    >
      {initials}
    </span>
  )
}
