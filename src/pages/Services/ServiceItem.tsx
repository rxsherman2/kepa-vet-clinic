import { useNavigate } from 'react-router'
import Icon from '../../components/Icon/Icon'
import Text from '../../components/Text/Text'
import Button from '../../components/Button/Button'
import type { Service } from '../../models'

interface ServiceItemProps {
  service: Service
  open: boolean
  onToggle: () => void
}

/** One accordion row: click the header to reveal details, price and duration. */
export default function ServiceItem({ service, open, onToggle }: ServiceItemProps) {
  const navigate = useNavigate()
  const panelId = `panel-${service.id}`
  const buttonId = `button-${service.id}`

  return (
    <div className="rounded-2xl border border-teal-900/15 bg-white">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center gap-4 p-5 text-left"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-200 text-teal-950">
            <Icon name={service.icon} size={22} />
          </span>
          <span className="flex-1">
            <span className="block text-lg font-bold">{service.title}</span>
            <span className="block text-sm text-teal-950/65">{service.summary}</span>
          </span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-bold">{service.formattedPrice}</span>
          <Icon name="chevron-down" className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </h3>

      <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion" data-open={open}>
        <div className="accordion__inner">
          <div className="space-y-4 px-5 pb-6 pt-1 md:pl-[4.75rem]">
            <Text variant="muted">{service.description}</Text>
            <ul className="list-disc space-y-1 pl-5">
              {service.includes.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Text variant="small">
              <strong>Price:</strong> {service.formattedPrice} · <strong>Duration:</strong> {service.formattedDuration}
            </Text>
            <Button variant="secondary" onClick={() => navigate(`/contacts?service=${service.id}`)}>Book this service</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
