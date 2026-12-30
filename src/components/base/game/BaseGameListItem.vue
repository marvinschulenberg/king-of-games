<script setup lang="ts">
  import type { Game } from '@/models'

  const model = defineModel<Game>({ required: true })

</script>

<template>
  <v-list-item :title="model.display_name">
    <template #prepend>
      <BaseGameAvatar :model-value="model" />
    </template>
  </v-list-item>
</template>
