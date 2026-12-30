import type { Session } from '@supabase/supabase-js'
import { defineStore } from 'pinia'
// Utilities
import { useAuthController } from '@/controller'

export const useAuthStore = defineStore('auth', () => {
  const authController = useAuthController()

  const loading = ref(false)
  const session = ref<Session | null>()
  const user = computed(() => session.value?.user)

  const authenticated = computed(() => user.value?.role === 'authenticated')

  async function login (email: string, password: string): Promise<void> {
    try {
      loading.value = true

      await authController.login(email, password)
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  async function logout (): Promise<void> {
    try {
      loading.value = true

      await authController.logout()
    } catch (error) {
      void error
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    session,
    user,
    authenticated,
    login,
    logout,
  }
})
