export const modes = { a: 'Observatory', b: 'Cinematic', c: 'Navigator' }
export type Mode = keyof typeof modes
export function modeFor(path: string): Mode | null {
  return (Object.keys(modes) as Mode[]).find(key => path === '/experiments/' + key) ?? null
}

export function summarize(times: number[]) {
  const sorted = [...times].sort((a,b) => a-b)
  return {
    fps: Math.round(1000 * times.length / times.reduce((a,b) => a+b, 0)),
    p95: Math.round(sorted[Math.ceil(times.length * .95)-1] * 10) / 10,
  }
}

export const targets = [
  { name: 'Earth', id: '03', radius: '6,371', type: 'Terrestrial', map: 'earth_daymap', tint: '#55baff' },
  { name: 'Mars', id: '04', radius: '3,390', type: 'Terrestrial', map: 'mars', tint: '#ff8354' },
  { name: 'Saturn', id: '06', radius: '58,232', type: 'Gas giant', map: 'saturn', tint: '#ffd893' },
]
export type Planet = typeof targets[number]
export const surface = (planet: Planet) => '/maps/2k_' + planet.map + '.jpg'
