import type { Player } from '@/models'
import { supabase } from '@/plugins/supabase'

export function usePlayerController () {
  async function getAllPlayer (): Promise<Player[]> {
    const { error, data } = await supabase.from('player').select('*')

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getPlayerById (id: string): Promise<Player | null> {
    const { error, data } = await supabase.from('player').select('*').eq('id', id).single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function getPlayerByName (name: string): Promise<Player | null> {
    const { error, data } = await supabase.from('player').select('*').eq('name', name).single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function postPlayer (player: Player): Promise<Player> {
    const { error, data } = await supabase.from('player').insert(player).select().single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function putPlayer (player: Player): Promise<Player> {
    const { error, data } = await supabase.from('player').update(player).eq('id', player.id).select().single()

    if (error) {
      console.error(error)
      throw error
    }

    return data
  }

  async function deletePlayer (player: Player): Promise<void> {
    const { error } = await supabase.from('player').delete().eq('id', player.id)

    if (error) {
      console.error(error)
      throw error
    }
  }

  return {
    getAllPlayer,
    getPlayerById,
    getPlayerByName,
    postPlayer,
    putPlayer,
    deletePlayer,
  }
}
