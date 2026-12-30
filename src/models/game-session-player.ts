import type { IdAttribute } from './id-attribute'

export type GameSessionPlayer = IdAttribute & {
  game_session_id: string
  player_id: string
  score?: number
  placement?: number
}
