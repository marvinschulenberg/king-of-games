import type { Player } from '@/models'
import { defineStore } from 'pinia'
import { useArray } from '@/composables'
import { usePlayerController, usePlayerImageController } from '@/controller'

export const usePlayerStore = defineStore('player', () => {
  const playerController = usePlayerController()
  const playerImageController = usePlayerImageController()

  const loading = ref(false)
  const model = ref<Player[]>([])
  const arrayComposbale = useArray(model)

  async function getAllPlayer (): Promise<void> {
    try {
      loading.value = true

      const response = await playerController.getAllPlayer()
      for (const el of response) {
        arrayComposbale.insert(el)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getPlayerById (id: string): Promise<void> {
    try {
      loading.value = true

      const response = await playerController.getPlayerById(id)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function getPlayerByName (name: string): Promise<void> {
    try {
      loading.value = true

      const response = await playerController.getPlayerByName(name)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function postPlayer (player: Player): Promise<void> {
    try {
      loading.value = true

      const response = await playerController.postPlayer(player)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function putPlayer (player: Player): Promise<void> {
    try {
      loading.value = true

      const response = await playerController.putPlayer(player)
      if (response) {
        arrayComposbale.insert(response)
      }
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function deletePlayer (player: Player): Promise<void> {
    try {
      loading.value = true

      await playerController.deletePlayer(player)
      arrayComposbale.remove(player)
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function postPlayerImage (player: Player, image: File) {
    try {
      loading.value = true

      player.image_url = await playerImageController.postPlayerImage(image)
      putPlayer(player)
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
    getAllPlayer,
    getPlayerByName,
    getPlayerById,
    postPlayer,
    putPlayer,
    deletePlayer,
    postPlayerImage,
    findAll,
    findById,
    findByName,
  }
})
