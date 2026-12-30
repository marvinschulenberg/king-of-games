import type { IdAttribute } from './id-attribute'

export type GameSession = IdAttribute & {
  game_id: string
  played_at?: string
}
