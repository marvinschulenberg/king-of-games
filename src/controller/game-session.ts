import type { GameSession } from '@/models'
import { supabase } from '@/plugins/supabase'

export function useGameSessionController () {
  async function getAllGameSession (): Promise<GameSession[]> {
    const { error, data } = await supabase.from('game_session').select('*')

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getGameSessionById (id: string): Promise<GameSession | null> {
    const { error, data } = await supabase.from('game_session').select('*').eq('id', id).single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getAllGameSessionByGameId (game_id: string): Promise<GameSession[]> {
    const { error, data } = await supabase.from('game_session').select('*').eq('game_id', game_id)

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function postGameSession (game_session: GameSession): Promise<GameSession> {
    const { error, data } = await supabase.from('game_session').insert(game_session).select().single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function putGameSession (game_session: GameSession): Promise<GameSession> {
    const { error, data } = await supabase.from('game_session').update(game_session).eq('id', game_session.id).select().single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function deleteGameSession (game_session: GameSession): Promise<void> {
    const { error } = await supabase.from('game_session').delete().eq('id', game_session.id)

    if (error) {
      console.error(error)
      throw error
    }
  }

  return {
    getAllGameSession,
    getGameSessionById,
    getAllGameSessionByGameId,
    postGameSession,
    putGameSession,
    deleteGameSession,
  }
}
