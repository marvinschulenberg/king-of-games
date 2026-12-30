import type { PlayerStats } from '@/models'
import { defineStore } from 'pinia'
import { usePlayerStatsController } from '@/controller'

export const usePlayerStatsStore = defineStore('player-stats', () => {
  const playerStatsController = usePlayerStatsController()

  const loading = ref(false)
  const model = ref<PlayerStats[]>([])
  const kingOfGames = ref<PlayerStats | null>(null)

  async function getAllPlayerStats (): Promise<void> {
    try {
      model.value.length = 0
      loading.value = true

      model.value = await playerStatsController.getAllPlayerStats()
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getPlayerStatsByPlayerId (player_id: string): Promise<void> {
    try {
      model.value.length = 0
      loading.value = true

      const response = await playerStatsController.getPlayerStatsByPlayerId(player_id)
      if (response) {
        model.value = [response]
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getKingOfGamesPlayerStats (): Promise<void> {
    try {
      kingOfGames.value = null
      loading.value = true

      kingOfGames.value = await playerStatsController.getKingOfGamesPlayerStats()
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getAllPlayerStatsMaxWinrate (year?: number): Promise<PlayerStats[]> {
    try {
      loading.value = true

      return await playerStatsController.getAllPlayerStatsMaxWinrate(year)
    } catch (error) {
      void error
      return []
    } finally {
      loading.value = false
    }
  }

  async function getAllPlayerStatsMaxGamesPlayed (year?: number): Promise<PlayerStats[]> {
    try {
      loading.value = true

      return await playerStatsController.getAllPlayerStatsMaxGamesPlayed(year)
    } catch (error) {
      void error
      return []
    } finally {
      loading.value = false
    }
  }

  async function getAllPlayerStatsMaxGamesWon (year?: number): Promise<PlayerStats[]> {
    try {
      loading.value = true

      return await playerStatsController.getAllPlayerStatsMaxGamesWon(year)
    } catch (error) {
      void error
      return []
    } finally {
      loading.value = false
    }
  }

  async function getAllPlayerStatsMaxAvgPlacement (year?: number): Promise<PlayerStats[]> {
    try {
      loading.value = true

      return await playerStatsController.getAllPlayerStatsMaxAvgPlacement(year)
    } catch (error) {
      void error
      return []
    } finally {
      loading.value = false
    }
  }

  function findByPlayerId (player_id: string) {
    return model.value.find(el => el.player_id === player_id)
  }

  return {
    loading,
    model,
    kingOfGames,
    getAllPlayerStats,
    getPlayerStatsByPlayerId,
    getKingOfGamesPlayerStats,
    getAllPlayerStatsMaxWinrate,
    getAllPlayerStatsMaxGamesWon,
    getAllPlayerStatsMaxGamesPlayed,
    getAllPlayerStatsMaxAvgPlacement,
    findByPlayerId,
  }
})
