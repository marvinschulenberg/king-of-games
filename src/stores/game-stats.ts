import type { GameStats } from '@/models'
import { defineStore } from 'pinia'
import { useGameStatsController } from '@/controller'

export const useGameStatsStore = defineStore('game-stats', () => {
  const playerStatsController = useGameStatsController()

  const loading = ref(false)
  const model = ref<GameStats[]>([])

  async function getAllGameStats (): Promise<void> {
    try {
      model.value.length = 0
      loading.value = true

      model.value = await playerStatsController.getAllGameStats()
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getGameStatsByGameId (game_id: string): Promise<void> {
    try {
      model.value.length = 0
      loading.value = true

      const response = await playerStatsController.getGameStatsByGameId(game_id)
      if (response) {
        model.value = [response]
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  function findByGameId (game_id: string) {
    return model.value.find(el => el.game_id === game_id)
  }

  return {
    loading,
    model,
    getAllGameStats,
    getGameStatsByGameId,
    findByGameId,
  }
})
