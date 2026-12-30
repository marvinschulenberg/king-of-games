import { useI18n } from 'vue-i18n'
import { useDate } from './date'

export function useDuration () {
  const { t } = useI18n()
  const dateComposable = useDate()

  const seconds = 1000
  const minutes = seconds * 60
  const hours = minutes * 60
  const days = hours * 24
  const weeks = days * 7
  const months = weeks * 4
  const years = months * 12

  const now = dateComposable.toISODateString(new Date())

  function format (date: string): string {
    if (date === now) {
      return t('duration.today')
    }

    const timeBetween = new Date(now).getTime() - new Date(date).getTime()
    if (timeBetween / years >= 1) {
      return t('duration.year', Math.floor(timeBetween / years))
    }
    if (timeBetween / months >= 1) {
      return t('duration.month', Math.floor(timeBetween / months))
    }
    if (timeBetween / weeks >= 1) {
      return t('duration.week', Math.floor(timeBetween / weeks))
    }
    return t('duration.day', Math.floor(timeBetween / days))
  }

  return {
    format,
  }
}
