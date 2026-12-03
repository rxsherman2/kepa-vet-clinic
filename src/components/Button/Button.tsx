import type { MouseEventHandler, ReactNode } from 'react'
import type { ButtonVariant } from '../../types'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-amber-300 text-teal-950 hover:bg-amber-200',
  secondary: 'bg-teal-900 text-white hover:bg-teal-800',
  outline: 'border border-teal-900/30 text-teal-900 hover:bg-teal-900/5',
  light: 'border border-white/70 text-white hover:bg-white/10',
}

interface ButtonProps {
  children: ReactNode
  onClick?: MouseEventHandler<HTMLButtonElement>
  variant?: ButtonVariant
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
}

export default function Button({ children, onClick, variant = 'primary', type = 'button', disabled, className = '' }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors disabled:opacity-50 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
