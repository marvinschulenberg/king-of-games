<script setup lang="ts">
  import type { Game } from '@/models'
  import { useTheme } from 'vuetify'
  import PlaceholderDark from '@/assets/game-image-placeholder_dark.png'
  import PlaceholderLight from '@/assets/game-image-placeholder_light.png'

  const model = defineModel<Game>({ required: true })

  const theme = useTheme()

  const dark = computed(() => theme.current.value.dark)
  const placeholder = computed(() => dark.value ? PlaceholderDark : PlaceholderLight)
</script>

<template>
  <v-img
    cover
    :src="model.image_url ?? placeholder"
  >
    <slot />
  </v-img>
</template>
