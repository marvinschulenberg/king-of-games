import type { Game } from '@/models'
import { supabase } from '@/plugins/supabase'

export function useGameController () {
  async function getAllGame (): Promise<Game[]> {
    const { error, data } = await supabase.from('game').select('*')

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getGameById (id: string): Promise<Game | null> {
    const { error, data } = await supabase.from('game').select('*').eq('id', id).single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getGameByName (name: string): Promise<Game | null> {
    const { error, data } = await supabase.from('game').select('*').eq('name', name).single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function postGame (game: Game): Promise<Game> {
    const { error, data } = await supabase.from('game').insert(game).select().single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function putGame (game: Game): Promise<Game> {
    const { error, data } = await supabase.from('game').update(game).eq('id', game.id).select().single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function deleteGame (game: Game): Promise<void> {
    const { error } = await supabase.from('game').delete().eq('id', game.id)

    if (error) {
      console.error(error)
      throw error
    }
  }

  return {
    getAllGame,
    getGameById,
    getGameByName,
    postGame,
    putGame,
    deleteGame,
  }
}
