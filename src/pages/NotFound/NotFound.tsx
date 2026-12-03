import Title from '../../components/Title/Title'
import Text from '../../components/Text/Text'
import Link from '../../components/Link/Link'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <div className="mx-auto max-w-6xl px-4 py-24">
      <Title level={1}>404</Title>
      <Text variant="lead" className="mt-4">This page does not exist. It may have been moved or the address has a typo.</Text>
      <p className="mt-6"><Link to="/">Back to the home page</Link></p>
    </div>
  )
}
