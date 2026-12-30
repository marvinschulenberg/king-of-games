export interface GameStats {
  game_id: string
  games_played?: number
  latest_played_at?: string
  max_wins_player_id?: string
  max_wins_player?: number
  max_winrate_player_id?: string
  max_winrate_player?: number
  max_avg_placement_player_id?: string
  max_avg_placement_player?: number
  max_avg_score_player_id?: string
  max_avg_score_player?: number
}
