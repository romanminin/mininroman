import LegalPage from '@/layouts/LegalPage'
import { privacySections } from '@/constants/legal'

export const metadata = {
  title: 'Политика конфиденциальности',
}

export default () => {
  return (
    <LegalPage
      title="Политика конфиденциальности"
      sections={privacySections}
    />
  )
}
