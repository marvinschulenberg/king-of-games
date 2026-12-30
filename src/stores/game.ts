import type { Game } from '@/models'
import { defineStore } from 'pinia'
import { useArray } from '@/composables'
import { useGameController, useGameImageController } from '@/controller'

export const useGameStore = defineStore('game', () => {
  const gameController = useGameController()
  const gameImageController = useGameImageController()

  const loading = ref(false)
  const model = ref<Game[]>([])
  const arrayComposbale = useArray(model)

  async function getAllGame (): Promise<void> {
    try {
      loading.value = true

      const response = await gameController.getAllGame()
      for (const el of response) {
        arrayComposbale.insert(el)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getGameByName (name: string): Promise<void> {
    try {
      loading.value = true

      const response = await gameController.getGameByName(name)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getGameById (id: string): Promise<void> {
    try {
      loading.value = true

      const response = await gameController.getGameById(id)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function postGame (game: Game): Promise<void> {
    try {
      loading.value = true

      const response = await gameController.postGame(game)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function putGame (game: Game): Promise<void> {
    try {
      loading.value = true

      const response = await gameController.putGame(game)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function deleteGame (game: Game): Promise<void> {
    try {
      loading.value = true

      await gameController.deleteGame(game)
      arrayComposbale.remove(game)
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function postGameImage (game: Game, image: File) {
    try {
      loading.value = true

      game.image_url = await gameImageController.postGameImage(image)
      putGame(game)
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  function findAll () {
    return model.value
  }

  function findById (id: string) {
    return model.value.find(el => el.id === id)
  }

  function findByName (name: string) {
    return model.value.find(el => el.name === name)
  }

  return {
    loading,
    model,
    getAllGame,
    getGameByName,
    getGameById,
    postGame,
    putGame,
    deleteGame,
    postGameImage,
    findAll,
    findById,
    findByName,
  }
})
