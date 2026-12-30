<script setup lang="ts">
  import type { Player } from '@/models'

  const model = defineModel<Player>({ required: true })

</script>

<template>
  <v-list-item :title="model.display_name">
    <template #prepend>
      <BasePlayerAvatar :model-value="model" />
    </template>

    <template #append>
      <slot name="append" />
    </template>
  </v-list-item>
</template>
