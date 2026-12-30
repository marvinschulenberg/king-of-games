import type { GameSessionPlayer } from '@/models'
import { defineStore } from 'pinia'
import { useArray } from '@/composables'
import { useGameSessionPlayerController } from '@/controller'

export const useGameSessionPlayerStore = defineStore('game-session-player', () => {
  const gameSessionPlayerController = useGameSessionPlayerController()

  const loading = ref(false)
  const model = ref<GameSessionPlayer[]>([])
  const arrayComposbale = useArray(model)

  async function getAllGameSessionPlayer (): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionPlayerController.getAllGameSessionPlayer()
      for (const el of response) {
        arrayComposbale.insert(el)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getGameSessionPlayerById (id: string): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionPlayerController.getGameSessionPlayerById(id)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getAllGameSessionPlayerByPlayerId (game_id: string): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionPlayerController.getAllGameSessionPlayerByPlayerId(game_id)
      for (const el of response) {
        arrayComposbale.insert(el)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getAllGameSessionPlayerByGameSessionId (game_session_id: string): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionPlayerController.getAllGameSessionPlayerByGameSessionId(game_session_id)
      for (const el of response) {
        arrayComposbale.insert(el)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function postGameSessionPlayer (game_session_player: GameSessionPlayer): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionPlayerController.postGameSessionPlayer(game_session_player)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function putGameSessionPlayer (game_session_player: GameSessionPlayer): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionPlayerController.putGameSessionPlayer(game_session_player)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function deleteGameSessionPlayer (game_session_player: GameSessionPlayer): Promise<void> {
    try {
      loading.value = true

      await gameSessionPlayerController.deleteGameSessionPlayer(game_session_player)
      arrayComposbale.remove(game_session_player)
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  function findAllByPlayerId (player_id: string) {
    return model.value.filter(el => el.player_id === player_id)
  }

  function findAllByGameSessionId (game_session_id: string) {
    return model.value.filter(el => el.game_session_id === game_session_id)
  }

  return {
    loading,
    model,
    getAllGameSessionPlayer,
    getGameSessionPlayerById,
    getAllGameSessionPlayerByPlayerId,
    getAllGameSessionPlayerByGameSessionId,
    postGameSessionPlayer,
    putGameSessionPlayer,
    deleteGameSessionPlayer,
    findAllByPlayerId,
    findAllByGameSessionId,
  }
})
