import { useState } from 'react'
import type { FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import Section from '../../components/Section/Section'
import Button from '../../components/Button/Button'
import Icon from '../../components/Icon/Icon'
import Tooltip from '../../components/Tooltip/Tooltip'
import Text from '../../components/Text/Text'
import Field, { inputClass } from './Field'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { ContactRequest } from '../../models'
import type { FormErrors, PetType } from '../../models'
import { clinic } from '../../data/clinic'
import { services } from '../../data/services'

export default function Contacts() {
  useDocumentTitle('Contacts and booking')
  const [params] = useSearchParams()
  const [request, setRequest] = useState(() => ContactRequest.empty(params.get('service') ?? ''))
  const [errors, setErrors] = useState<FormErrors>({})
  const [sent, setSent] = useState(false)

  const { data } = request

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = request.validate()
    setErrors(found)
    if (Object.keys(found).length === 0) {
      // No backend in this educational project: the request stays in the browser.
      console.info('Appointment request', request.data)
      setSent(true)
    }
  }

  return (
    <>
      <Section title="Book a visit" subtitle="Leave your details and we will call you back to confirm the time.">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <ul className="space-y-4">
            <li className="flex items-start gap-3"><Icon name="map-pin" className="mt-1 shrink-0" />{clinic.fullAddress}</li>
            <li>
              <Tooltip text="Tap to call">
                <a href={clinic.phoneHref} className="flex items-center gap-3 font-semibold"><Icon name="phone" />{clinic.phone}</a>
              </Tooltip>
            </li>
            <li><a href={`mailto:${clinic.email}`} className="flex items-center gap-3"><Icon name="mail" />{clinic.email}</a></li>
            {clinic.hours.map((h) => (
              <li key={h.days} className="flex items-center gap-3"><Icon name="clock" /><span className="w-14 font-semibold">{h.days}</span>{h.time}</li>
            ))}
          </ul>

          {sent ? (
            <div role="status" className="rounded-2xl bg-teal-50 p-8">
              <p className="text-xl font-bold">Thank you, {data.name}!</p>
              <Text variant="muted" className="mt-2">We will contact you at {data.phone} to confirm your visit.</Text>
              <Button variant="outline" className="mt-6" onClick={() => { setRequest(ContactRequest.empty()); setSent(false) }}>
                Send another request
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Your name" error={errors.name}>
                <input id="name" className={inputClass} value={data.name} autoComplete="name" aria-describedby={errors.name ? 'name-error' : undefined} onChange={(e) => setRequest(request.with('name', e.target.value))} />
              </Field>
              <Field id="phone" label="Phone" error={errors.phone}>
                <input id="phone" type="tel" className={inputClass} value={data.phone} autoComplete="tel" aria-describedby={errors.phone ? 'phone-error' : undefined} onChange={(e) => setRequest(request.with('phone', e.target.value))} />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input id="email" type="email" className={inputClass} value={data.email} autoComplete="email" aria-describedby={errors.email ? 'email-error' : undefined} onChange={(e) => setRequest(request.with('email', e.target.value))} />
              </Field>
              <Field id="pet" label="Pet">
                <select id="pet" className={inputClass} value={data.pet} onChange={(e) => setRequest(request.with('pet', e.target.value as PetType))}>
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="small">Rabbit or rodent</option>
                  <option value="other">Other</option>
                </select>
              </Field>
              <Field id="service" label="Service">
                <select id="service" className={inputClass} value={data.serviceId} onChange={(e) => setRequest(request.with('serviceId', e.target.value))}>
                  <option value="">Not sure yet</option>
                  {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
              </Field>
              <Field id="date" label="Preferred date" error={errors.date}>
                <input id="date" type="date" className={inputClass} value={data.date} aria-describedby={errors.date ? 'date-error' : undefined} onChange={(e) => setRequest(request.with('date', e.target.value))} />
              </Field>
              <div className="sm:col-span-2">
                <Field id="message" label="What is the visit about?">
                  <textarea id="message" rows={4} className={inputClass} value={data.message} onChange={(e) => setRequest(request.with('message', e.target.value))} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" variant="secondary">Request a visit</Button>
              </div>
            </form>
          )}
        </div>
      </Section>

      <section aria-label="Map" className="mx-auto max-w-6xl px-4 pb-16">
        <iframe
          title={`Map: ${clinic.fullAddress}`}
          src={clinic.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-96 w-full rounded-3xl border-0"
        />
      </section>
    </>
  )
}
