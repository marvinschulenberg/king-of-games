<script setup lang="ts">
  import type { Player } from '@/models'

  const model = defineModel<Player>({ required: true })

</script>

<template>
  <v-avatar
    :color="model.color"
  >
    <v-img v-if="model.image_url" :src="model.image_url" />
    <span v-else class="text-uppercase">{{ model.display_name[0] }}</span>
  </v-avatar>
</template>
