import { supabase } from '@/plugins/supabase'

export function usePlayerImageController () {
  async function postPlayerImage (image: File): Promise<string> {
    const filePath = `${image.name}_${Date.now()}`

    const { error } = await supabase.storage.from('player_image').upload(filePath, image)

    if (error) {
      console.log(error)
      throw error
    }

    const { data } = supabase.storage.from('player_image').getPublicUrl(filePath)

    return data.publicUrl
  }

  return {
    postPlayerImage,
  }
}
