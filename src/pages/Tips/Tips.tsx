import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Icon from '../../components/Icon/Icon'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { tips } from '../../data/tips'

export default function Tips() {
  useDocumentTitle('Pet care tips')

  return (
    <Section title="Pet care tips" subtitle="Six short fact sheets from FEDIAF, the European pet food industry federation. Each card opens the source in a new tab.">
      <ul className="grid gap-6 sm:grid-cols-2">
        {tips.map((tip) => (
          <li key={tip.id}>
            <a
              href={tip.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full rounded-2xl transition-transform hover:-translate-y-1"
            >
              <Card title={tip.title} text={tip.description} icon={tip.icon}>
                <span className="mt-auto inline-flex items-center gap-1 font-semibold text-teal-800">
                  Read the fact sheet <Icon name="external" size={16} />
                </span>
              </Card>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
