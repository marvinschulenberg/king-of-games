<script setup lang="ts">
  import type { Player } from '@/models'
  import { useTheme } from 'vuetify'
  import PlaceholderDark from '@/assets/player-image-placeholder_dark.png'
  import PlaceholderLight from '@/assets/player-image-placeholder_light.png'

  const model = defineModel<Player>({ required: true })

  const theme = useTheme()

  const dark = computed(() => theme.current.value.dark)
  const placeholder = computed(() => dark.value ? PlaceholderDark : PlaceholderLight)
</script>

<template>
  <v-avatar
    border
    :image="model.image_url ?? placeholder"
  />
</template>
