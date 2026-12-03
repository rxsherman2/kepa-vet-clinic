import Section from '../../components/Section/Section'
import Image from '../../components/Image/Image'
import Card from '../../components/Card/Card'
import Avatar from '../../components/Avatar/Avatar'
import Tooltip from '../../components/Tooltip/Tooltip'
import Text from '../../components/Text/Text'
import Icon from '../../components/Icon/Icon'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { images } from '../../data/images'
import { doctors } from '../../data/doctors'

export default function Doctors() {
  useDocumentTitle('Our doctors')

  return (
    <>
      <Section title="Our doctors" subtitle="Four vets, one team. Book with a specialist or let us choose the right one for your pet.">
        <Image src={images.team} alt="The Ķepa Vet Clinic team" priority className="aspect-[21/9] w-full rounded-3xl object-cover" />
      </Section>

      <Section title="Who will see your pet" tinted>
        <div className="grid gap-6 md:grid-cols-2">
          {doctors.map((d) => (
            <Card
              key={d.id}
              title={d.name}
              media={
                <div className="flex items-center gap-4">
                  <Avatar name={d.name} initials={d.initials} size={64} />
                  <Text variant="small" className="font-semibold">{d.specialty}</Text>
                </div>
              }
              text={d.bio}
            >
              <dl className="mt-auto space-y-2 text-sm">
                <div className="flex gap-2">
                  <dt className="font-semibold">Experience:</dt>
                  <dd>
                    <Tooltip text="Years of practice as a vet">
                      <span tabIndex={0} className="underline decoration-dotted underline-offset-4">{d.experienceLabel}</span>
                    </Tooltip>
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold"><Icon name="clock" size={16} className="mr-1 inline" />Schedule:</dt>
                  <dd>{d.schedule.toString()}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold">Languages:</dt>
                  <dd>{d.languages.join(', ')}</dd>
                </div>
              </dl>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
