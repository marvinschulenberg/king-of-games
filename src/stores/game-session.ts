import type { GameSession, GameSessionPlayer } from '@/models'
import { defineStore } from 'pinia'
import { useArray } from '@/composables'
import { useGameSessionController } from '@/controller'
import { useGameSessionPlayerStore } from './game-session-player'

export const useGameSessionStore = defineStore('game-session', () => {
  const gameSessionPlayerStore = useGameSessionPlayerStore()

  const gameSessionController = useGameSessionController()

  const loading = ref(false)
  const model = ref<GameSession[]>([])
  const arrayComposbale = useArray(model)

  async function getAllGameSession (): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionController.getAllGameSession()
      for (const el of response) {
        arrayComposbale.insert(el)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getGameSessionById (id: string): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionController.getGameSessionById(id)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getGameSessionByGameId (game_id: string): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionController.getAllGameSessionByGameId(game_id)
      for (const el of response) {
        arrayComposbale.insert(el)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function postGameSession (game_session: GameSession, all_game_session_player?: Array<GameSessionPlayer>): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionController.postGameSession(game_session)
      if (response) {
        arrayComposbale.insert(response)

        if (all_game_session_player) {
          for (const gameSessionPlayer of all_game_session_player) {
            gameSessionPlayer.game_session_id = response.id
          }

          await Promise.all(all_game_session_player.map(el => gameSessionPlayerStore.postGameSessionPlayer(el)))
        }
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function putGameSession (game_session: GameSession): Promise<void> {
    try {
      loading.value = true

      const response = await gameSessionController.putGameSession(game_session)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function deleteGameSession (game_session: GameSession): Promise<void> {
    try {
      loading.value = true

      await gameSessionController.deleteGameSession(game_session)
      arrayComposbale.remove(game_session)
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  function findById (id: string) {
    return model.value.find(el => el.id === id)
  }

  function findAllByGameId (game_id: string) {
    return model.value.filter(el => el.game_id === game_id)
  }

  return {
    loading,
    model,
    getAllGameSession,
    getGameSessionById,
    getGameSessionByGameId,
    postGameSession,
    putGameSession,
    deleteGameSession,
    findById,
    findAllByGameId,
  }
})
