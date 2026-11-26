import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: { translation: { appName: 'SEVA PARIVARTAN', tagline: 'Mutual Transfer Finder for Government Employees', getStarted: 'Get Started', login: 'Login', register: 'Register' } },
  hi: { translation: { appName: 'सेवा परिवर्तन', tagline: 'सरकारी कर्मचारियों के लिए म्यूचुअल ट्रांसफर', getStarted: 'शुरू करें', login: 'लॉगिन', register: 'रजिस्टर' } },
  bn: { translation: {} },
  ta: { translation: {} },
  te: { translation: {} },
  mr: { translation: {} },
  gu: { translation: {} },
  kn: { translation: {} },
  pa: { translation: {} },
  or: { translation: {} },
  ml: { translation: {} }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  })

export default i18n


