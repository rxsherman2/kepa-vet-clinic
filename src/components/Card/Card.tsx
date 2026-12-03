import type { ReactNode } from 'react'
import Image from '../Image/Image'
import Title from '../Title/Title'
import Text from '../Text/Text'
import Icon from '../Icon/Icon'
import type { IconName } from '../../types'

interface CardProps {
  title: string
  text?: string
  image?: string
  imageAlt?: string
  icon?: IconName
  media?: ReactNode
  children?: ReactNode
  className?: string
}

/** Card with optional picture/icon, a title, text and free-form content. */
export default function Card({ title, text, image, imageAlt = '', icon, media, children, className = '' }: CardProps) {
  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-2xl border border-teal-900/15 bg-white ${className}`}>
      {image && <Image src={image} alt={imageAlt} className="aspect-[16/9] w-full object-cover" />}
      <div className="flex flex-1 flex-col gap-3 p-6">
        {icon && (
          <span className="grid size-11 place-items-center rounded-xl bg-amber-200 text-teal-950">
            <Icon name={icon} size={22} />
          </span>
        )}
        {media}
        <Title level={3}>{title}</Title>
        {text && <Text variant="muted">{text}</Text>}
        {children}
      </div>
    </article>
  )
}
