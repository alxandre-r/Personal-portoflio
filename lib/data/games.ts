import type { ProjectColor } from './types'

export interface Game {
  slug: 'fogwar' | 'cargame' | 'finabulle'
  title: string
  cover: string
  colorKey: ProjectColor
  /** Only set once the game can really be played or downloaded. */
  itch?: string
}

// Blocks of the games page; their texts are in dictionaries/<lang>.json (projects.games.items).
export const games: Game[] = [
  {
    slug: 'fogwar',
    title: 'FogWar',
    cover: '/projects/fogwar/night-raid.png',
    colorKey: 'cyan',
    itch: 'https://alexandrenotdev.itch.io/fogwar',
  },
  { slug: 'cargame', title: 'CarGame', cover: '/projects/cargame/workshop.jpg', colorKey: 'amber' },
  { slug: 'finabulle', title: 'Finabulle', cover: '/projects/finabulle/reef.jpg', colorKey: 'blue' },
]
