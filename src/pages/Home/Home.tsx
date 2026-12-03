import { useNavigate } from 'react-router'
import Image from '../../components/Image/Image'
import Title from '../../components/Title/Title'
import Text from '../../components/Text/Text'
import Button from '../../components/Button/Button'
import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Link from '../../components/Link/Link'
import Icon from '../../components/Icon/Icon'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { images } from '../../data/images'
import { services } from '../../data/services'
import { clinic } from '../../data/clinic'

export default function Home() {
  useDocumentTitle('Veterinary clinic in Riga')
  const navigate = useNavigate()

  return (
    <>
      <div className="hero">
        <Image src={images.hero} alt="A happy golden retriever looking at the camera" priority className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="hero__scrim" />
        <div className="mx-auto w-full max-w-6xl px-4 py-20 text-white">
          <Title level={1} className="max-w-2xl">Calm, careful vet care for dogs and cats in Riga</Title>
          <Text variant="lead" className="mt-5 max-w-xl text-teal-50/90">
            Check-ups, vaccination, dentistry, surgery and emergency help, all in one clinic on Brīvības iela.
          </Text>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => navigate('/contacts')}>Book a visit</Button>
            <Button variant="light" onClick={() => navigate('/services')}>See services and prices</Button>
          </div>
        </div>
      </div>

      <Section title="What we do" subtitle="The three visits most pet owners start with.">
        <div className="grid gap-6 md:grid-cols-3">
          {services.slice(0, 3).map((s) => (
            <Card key={s.id} title={s.title} text={s.summary} icon={s.icon}>
              <Text variant="small" className="mt-auto font-semibold">{s.formattedPrice}</Text>
            </Card>
          ))}
        </div>
        <p className="mt-8"><Link to="/services">All services</Link></p>
      </Section>

      <Section title="Visit us" subtitle={clinic.fullAddress} tinted>
        <div className="grid gap-8 md:grid-cols-2">
          <ul className="space-y-3">
            {clinic.hours.map((h) => (
              <li key={h.days} className="flex items-center gap-3">
                <Icon name="clock" size={18} />
                <span className="w-20 font-semibold">{h.days}</span>
                {h.time}
              </li>
            ))}
          </ul>
          <div className="space-y-4">
            <Text>Is it urgent? Call us before you set off, so the team is ready when you arrive.</Text>
            <Button variant="secondary" onClick={() => (window.location.href = clinic.phoneHref)}>
              <Icon name="phone" size={18} /> Call {clinic.phone}
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
