import { useState } from 'react'
import Section from '../../components/Section/Section'
import Text from '../../components/Text/Text'
import ServiceItem from './ServiceItem'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { services } from '../../data/services'

export default function Services() {
  useDocumentTitle('Services and prices')
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <Section title="Services and prices" subtitle="Click a service to see what is included. All prices are in euros and include VAT.">
      <div className="space-y-3">
        {services.map((s) => (
          <ServiceItem key={s.id} service={s} open={openId === s.id} onToggle={() => setOpenId(openId === s.id ? null : s.id)} />
        ))}
      </div>
      <Text variant="small" className="mt-6 text-teal-950/65">
        “From” prices are a starting point. The vet confirms the final cost after the examination.
      </Text>
    </Section>
  )
}
