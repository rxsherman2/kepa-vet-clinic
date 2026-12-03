import Logo from '../Logo/Logo'
import Menu from '../Menu/Menu'
import Text from '../Text/Text'
import Icon from '../Icon/Icon'
import Tooltip from '../Tooltip/Tooltip'
import { footerMenu } from '../../data/navigation'
import { clinic } from '../../data/clinic'

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-teal-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <Logo text="Ķepa Vet" />
          <Text variant="small" className="max-w-xs text-teal-100/80">
            Everyday and emergency veterinary care for dogs and cats in the centre of Riga.
          </Text>
        </div>

        <Menu items={footerMenu} variant="footer" label="Footer" className="flex-col" />

        <ul className="space-y-3 text-sm">
          <li className="flex items-start gap-2">
            <Icon name="map-pin" size={18} className="mt-0.5 shrink-0" />
            {clinic.fullAddress}
          </li>
          <li>
            <Tooltip text="Call us">
              <a href={clinic.phoneHref} className="flex items-center gap-2 hover:text-white">
                <Icon name="phone" size={18} /> {clinic.phone}
              </a>
            </Tooltip>
          </li>
          <li>
            <a href={`mailto:${clinic.email}`} className="flex items-center gap-2 hover:text-white">
              <Icon name="mail" size={18} /> {clinic.email}
            </a>
          </li>
          <li className="flex gap-4 pt-1">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook</a>
          </li>
        </ul>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-sm text-teal-100/70">
        © {new Date().getFullYear()} {clinic.name}. Educational project.
      </p>
    </footer>
  )
}
