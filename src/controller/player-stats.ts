import type { PlayerStats } from '@/models'
import { supabase } from '@/plugins/supabase'

export function usePlayerStatsController () {
  async function getAllPlayerStats (): Promise<PlayerStats[]> {
    const { error, data } = await supabase.from('player_stats')
      .select('*')

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getPlayerStatsByPlayerId (player_id: string): Promise<PlayerStats | null> {
    const { error, data } = await supabase.from('player_stats')
      .select('*')
      .eq('player_id', player_id)
      .single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getKingOfGamesPlayerStats (): Promise<PlayerStats | null> {
    const { error, data } = await supabase.from('player_stats')
      .select('*')
      .order('winrate', { ascending: false })
      .order('avg_placement', { ascending: true })
      .order('games_won', { ascending: false })
      .order('games_played', { ascending: false })
      .limit(1)

    if (error) {
      console.error(error)
      throw error
    }

    return data[0]
  }

  async function getAllPlayerStatsMaxWinrate (year?: number): Promise<PlayerStats[]> {
    const query = year
      ? supabase.from('player_yearly_stats')
          .select('*')
          .eq('year', year)
          .order('winrate', { ascending: false })
          .order('games_played', { ascending: false })
      : supabase.from('player_stats')
          .select('*')
          .order('winrate', { ascending: false })
          .order('games_played', { ascending: false })

    const { error, data } = await query
      .limit(3)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getAllPlayerStatsMaxGamesPlayed (year?: number): Promise<PlayerStats[]> {
    const query = year
      ? supabase.from('player_yearly_stats')
          .select('*')
          .eq('year', year)
          .order('games_played', { ascending: false })
      : supabase.from('player_stats')
          .select('*')
          .order('games_played', { ascending: false })

    const { error, data } = await query
      .limit(3)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getAllPlayerStatsMaxGamesWon (year?: number): Promise<PlayerStats[]> {
    const query = year
      ? supabase.from('player_yearly_stats')
          .select('*')
          .eq('year', year)
          .order('games_won', { ascending: false })
          .order('games_played', { ascending: false })
      : supabase.from('player_stats')
          .select('*')
          .order('games_won', { ascending: false })
          .order('games_played', { ascending: false })

    const { error, data } = await query
      .limit(3)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getAllPlayerStatsMaxAvgPlacement (year?: number): Promise<PlayerStats[]> {
    const query = year
      ? supabase.from('player_yearly_stats')
          .select('*')
          .eq('year', year)
          .order('avg_placement', { ascending: true })
          .order('games_played', { ascending: false })
      : supabase.from('player_stats')
          .select('*')
          .order('avg_placement', { ascending: true })
          .order('games_played', { ascending: false })

    const { error, data } = await query
      .limit(3)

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
