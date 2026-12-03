import { useState } from 'react'
import { useNavigate } from 'react-router'
import Logo from '../Logo/Logo'
import Menu from '../Menu/Menu'
import Button from '../Button/Button'
import Icon from '../Icon/Icon'
import { headerMenu } from '../../data/navigation'

export default function Header() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const book = () => {
    setOpen(false)
    navigate('/contacts')
  }

  return (
    <header className="sticky top-0 z-20 bg-teal-950 shadow-lg shadow-teal-950/20">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Logo text="Ķepa Vet" />

        <div className="hidden items-center gap-8 md:flex">
          <Menu items={headerMenu} label="Main" />
          <Button onClick={book}>Book a visit</Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>

      {open && (
        <div className="space-y-4 border-t border-white/10 px-4 pb-5 pt-4 md:hidden" onClick={() => setOpen(false)}>
          <Menu items={headerMenu} label="Main (mobile)" className="flex-col" />
          <Button onClick={book} className="w-full">Book a visit</Button>
        </div>
      )}
    </header>
  )
}
