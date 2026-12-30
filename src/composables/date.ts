export function useDate () {
  function toISODateString (date: Date) {
    return date.toISOString().slice(0, 10)
  }

  return {
    toISODateString,
  }
}
