export function parseCSV(text) {
  const lines = text.trim().split('\n')
  const [header, ...rows] = lines.map(l => l.split(','))
  return { header, rows }
}
