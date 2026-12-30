<script setup lang="ts">
  import type { Player } from '@/models'

  const model = defineModel<Player>({ required: true })

</script>

<template>
  <v-chip :text="model.display_name">
    <template #prepend>
      <BasePlayerAvatar class="text-body-small" :model-value="model" start />
    </template>
  </v-chip>
</template>
