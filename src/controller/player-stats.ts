import type { PlayerStats } from '@/models'
import { supabase } from '@/plugins/supabase'

export function usePlayerStatsController () {
  async function getAllPlayerStats (): Promise<PlayerStats[]> {
    const { error, data } = await supabase.from('player_stats').select('*')

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getPlayerStatsByPlayerId (player_id: string): Promise<PlayerStats | null> {
    const { error, data } = await supabase.from('player_stats').select('*').eq('player_id', player_id).single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getKingOfGamesPlayerStats (): Promise<PlayerStats | null> {
    const { error, data } = await supabase.from('player_stats').select('*').order('winrate', { ascending: false }).order('games_won', { ascending: false }).limit(1)

    if (error) {
      console.error(error)
      throw error
    }

    return data[0]
  }

  async function getAllPlayerStatsMaxWinrate (): Promise<PlayerStats[]> {
    const { error, data } = await supabase.from('player_stats').select('*').order('winrate', { ascending: false }).order('games_played', { ascending: false }).limit(3)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getAllPlayerStatsMaxGamesPlayed (): Promise<PlayerStats[]> {
    const { error, data } = await supabase.from('player_stats').select('*').order('games_played', { ascending: false }).limit(3)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getAllPlayerStatsMaxGamesWon (): Promise<PlayerStats[]> {
    const { error, data } = await supabase.from('player_stats').select('*').order('games_won', { ascending: false }).limit(3)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getAllPlayerStatsMaxAvgPlacement (): Promise<PlayerStats[]> {
    const { error, data } = await supabase.from('player_stats').select('*').order('avg_placement', { ascending: true }).order('games_played', { ascending: false }).limit(3)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  return {
    getAllPlayerStats,
    getPlayerStatsByPlayerId,
    getKingOfGamesPlayerStats,
    getAllPlayerStatsMaxWinrate,
    getAllPlayerStatsMaxGamesWon,
    getAllPlayerStatsMaxGamesPlayed,
    getAllPlayerStatsMaxAvgPlacement,
  }
}
