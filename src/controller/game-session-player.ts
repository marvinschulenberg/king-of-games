import type { GameSessionPlayer } from '@/models'
import { supabase } from '@/plugins/supabase'

export function useGameSessionPlayerController () {
  async function getAllGameSessionPlayer (): Promise<GameSessionPlayer[]> {
    const { error, data } = await supabase.from('game_session_player').select('*')

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getGameSessionPlayerById (id: string): Promise<GameSessionPlayer | null> {
    const { error, data } = await supabase.from('game_session_player').select('*').eq('id', id).single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getAllGameSessionPlayerByGameSessionId (game_session_id: string): Promise<GameSessionPlayer[]> {
    const { error, data } = await supabase.from('game_session_player').select('*').eq('game_session_id', game_session_id)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getAllGameSessionPlayerByPlayerId (player_id: string): Promise<GameSessionPlayer[]> {
    const { error, data } = await supabase.from('game_session_player').select('*').eq('player_id', player_id)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function postGameSessionPlayer (game_session_player: GameSessionPlayer): Promise<GameSessionPlayer> {
    const { error, data } = await supabase.from('game_session_player').insert(game_session_player).select().single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function putGameSessionPlayer (game_session_player: GameSessionPlayer): Promise<GameSessionPlayer> {
    const { error, data } = await supabase.from('game_session_player').update(game_session_player).eq('id', game_session_player.id).select().single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function deleteGameSessionPlayer (gameSessionPlayer: GameSessionPlayer): Promise<void> {
    const { error } = await supabase.from('game_session_player').delete().eq('id', gameSessionPlayer.id)

    if (error) {
      console.error(error)
      throw error
    }
  }

  return {
    getAllGameSessionPlayer,
    getGameSessionPlayerById,
    getAllGameSessionPlayerByGameSessionId,
    getAllGameSessionPlayerByPlayerId,
    postGameSessionPlayer,
    putGameSessionPlayer,
    deleteGameSessionPlayer,
  }
}
