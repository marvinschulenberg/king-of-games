import { supabase } from '@/plugins/supabase'

export function useAuthController () {
  async function login (email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      console.error(error)
      throw error
    }
  }

  async function logout () {
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error(error)
      throw error
    }
  }

  return {
    login,
    logout,
  }
}
