<script setup lang="ts">
  import type { Game } from '@/models'

  const model = defineModel<Game>({ required: true })

</script>

<template>
  <v-chip :text="model.display_name">
    <template #prepend>
      <BaseGameAvatar :model-value="model" start />
    </template>
  </v-chip>
</template>
