import type { GameStats } from '@/models'
import { supabase } from '@/plugins/supabase'

export function useGameStatsController () {
  async function getAllGameStats (): Promise<GameStats[]> {
    const { error, data } = await supabase.from('game_stats').select('*')

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getGameStatsByGameId (game_id: string): Promise<GameStats | null> {
    const { error, data } = await supabase.from('game_stats').select('*').eq('game_id', game_id).single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  return {
    getAllGameStats,
    getGameStatsByGameId,
  }
}
