import LegalPage from '@/layouts/LegalPage'
import { personalDataSections } from '@/constants/legal'

export const metadata = {
  title: 'Согласие на обработку персональных данных',
}

export default () => {
  return (
    <LegalPage
      title="Согласие на обработку персональных данных"
      sections={personalDataSections}
    />
  )
}
