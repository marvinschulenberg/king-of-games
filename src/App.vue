<script lang="ts" setup>
  import type { Subscription } from '@supabase/supabase-js'
  import { storeToRefs } from 'pinia'
  import { useI18n } from 'vue-i18n'
  import { supabase } from './plugins/supabase'
  import { useAuthStore } from './stores/auth'

  const authStore = useAuthStore()
  const { session } = storeToRefs(authStore)

  const i18n = useI18n()
  const authListener = ref<Subscription>()

  onMounted(() => {
    authListener.value = supabase.auth.onAuthStateChange((_event, newSession) => {
      session.value = newSession
    }).data.subscription
    i18n.locale.value = navigator.language.slice(0, 2)
  })

  onUnmounted(() => {
    authListener.value?.unsubscribe()
  })

</script>

<template>
  <v-app>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>
