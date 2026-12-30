import { useI18n } from 'vue-i18n'

export function useValidator () {
  const { t } = useI18n()

  function required (value: any | any[] | undefined): true | string {
    return (Array.isArray(value) ? value.length > 0 : !!value) || t('validator.required')
  }

  function email (value: string | undefined): true | string {
    return !value || /.[^\n\r@\u2028\u2029]*@.+\..+/.test(value) || t('validator.email')
  }

  function whitespace (value: string | undefined): true | string {
    return !value || !(/\s/.test(value)) || t('validator.whitespace')
  }

  async function unique (value: Promise<any>): Promise<true | string> {
    try {
      return !(await value) || t('validator.unqiue')
    } catch (error) {
      void error
      return true
    }
  }

  return {
    required,
    email,
    whitespace,
    unique,
  }
}
