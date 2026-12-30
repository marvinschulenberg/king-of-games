export function useColor () {
  const colors = [
    '#F44336',
    '#E91E63',
    '#9C27B0',
    '#673AB7',
    '#3F51B5',
    '#2196F3',
    '#03A9F4',
    '#00BCD4',
    '#009688',
    '#4CAF50',
    '#8BC34A',
    '#CDDC39',
    '#FFEB3B',
    '#FF9800',
    '#FF5722',
  ]

  function randomInteger (min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min
  }

  function random () {
    return colors[randomInteger(0, colors.length - 1)]
  }

  return {
    colors,
    random,
  }
}
