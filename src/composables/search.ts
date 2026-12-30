import type { DisplayNameAttribute } from '@/models'

export function useSearch () {
  const search = ref('')

  function searchBy (attribute: string) {
    return attribute.toLowerCase().includes(search.value.toLowerCase())
  }

  function byDisplayName<T extends DisplayNameAttribute> (items: T[]) {
    return items.filter(el => searchBy(el.display_name))
  }

  return {
    search,
    byDisplayName,
  }
}
