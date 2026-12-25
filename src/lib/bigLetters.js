// Block letters, 12 x 12, the way a mainframe prints a job name on its separator page.
// Each letter is drawn with itself. To use another name, add its letters here.
const full = '############'
const sides = '##        ##'
const shapes = {
  A: [' ########## ', full, sides, sides, sides, full, full, sides, sides, sides, sides, sides],
  B: ['########### ', full, sides, sides, '##       ##', '##########', '##########', '##       ##', sides, sides, full, '###########'],
  H: [sides, sides, sides, sides, sides, full, full, sides, sides, sides, sides, sides],
  R: ['###########', full, sides, sides, sides, full, '###########', '##    ##', '##     ##', '##      ##', '##       ##', sides],
  T: [full, full, ...Array(10).fill('     ##')],
}

export function bigLetters(word) {
  const letters = [...word.toUpperCase()].filter((c) => shapes[c])
  return Array.from({ length: 12 }, (_, row) =>
    letters.map((c) => shapes[c][row].padEnd(12).replaceAll('#', c)).join('  ').trimEnd(),
  ).join('\n')
}
