import { createElement } from 'react'
import type { ReactNode } from 'react'
import type { TitleLevel } from '../../types'

const sizes: Record<TitleLevel, string> = {
  1: 'text-4xl md:text-6xl font-extrabold leading-[1.05]',
  2: 'text-3xl md:text-4xl font-extrabold',
  3: 'text-xl md:text-2xl font-bold',
  4: 'text-lg font-bold',
  5: 'text-base font-bold',
  6: 'text-sm font-bold',
}

interface TitleProps {
  level?: TitleLevel
  children: ReactNode
  className?: string
  id?: string
}

export default function Title({ level = 2, children, className = '', id }: TitleProps) {
  return createElement(`h${level}`, { id, className: `${sizes[level]} ${className}` }, children)
}
