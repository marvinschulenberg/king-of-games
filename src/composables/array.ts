import type { IdAttribute } from '@/models'
import type { MaybeRef } from 'vue'

export function useArray (maybeRef: MaybeRef<Array<IdAttribute>>) {
  function insert (value: IdAttribute) {
    const find = toValue(maybeRef).findIndex(el => el.id === value.id)
    if (find === -1) {
      if (isRef(maybeRef)) {
        maybeRef.value.push(value)
      } else {
        maybeRef.push(value)
      }
    } else {
      if (isRef(maybeRef)) {
        maybeRef.value[find] = value
      } else {
        maybeRef[find] = value
      }
    }
  }

  function remove (value: IdAttribute) {
    const find = toValue(maybeRef).findIndex(el => el.id === value.id)
    if (find === -1) {
      return
    }

    if (isRef(maybeRef)) {
      maybeRef.value.splice(find, 1)
    } else {
      maybeRef.splice(find, 1)
    }
  }

  return {
    insert,
    remove,
  }
}
