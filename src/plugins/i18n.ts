import { createI18n } from 'vue-i18n'
import datetimeFormats from '@/i18n/datetime-formats'
import messages from '@/i18n/messages'

export default createI18n({
  legacy: false,
  locale: 'de',
  fallbackLocale: 'en',
  messages,
  datetimeFormats,
})
