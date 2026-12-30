import { supabase } from '@/plugins/supabase'

export function useGameImageController () {
  async function postGameImage (image: File): Promise<string> {
    const filePath = `${image.name}_${Date.now()}`

    const { error } = await supabase.storage.from('game_image').upload(filePath, image)

    if (error) {
      console.log(error)
      throw error
    }

    const { data } = supabase.storage.from('game_image').getPublicUrl(filePath)

    return data.publicUrl
  }

  return {
    postGameImage,
  }
}
