export function useSort () {
  function byString (a: string | undefined, b: string | undefined, desc = false, nullsLast = true): number {
    if (!a && !b) {
      return 0
    }
    if (!a) {
      return nullsLast ? -1 : 1
    }
    if (!b) {
      return nullsLast ? 1 : -1
    }

    return desc ? b.localeCompare(a) : a.localeCompare(b)
  }

  function byNumber (a: number | undefined, b: number | undefined, desc = false, nullsLast = true): number {
    if (!a && !b) {
      return 0
    }
    if (!a) {
      return nullsLast ? -1 : 1
    }
    if (!b) {
      return nullsLast ? 1 : -1
    }

    return desc ? b - a : a - b
  }

  return {
    byString,
    byNumber,
  }
}
