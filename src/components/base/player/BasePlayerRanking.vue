<script setup lang="ts">
  import type { Player } from '@/models'

  const model = defineModel<Player>({ required: true })

  defineProps({
    subtitle: { type: String, default: undefined },
    placement: { type: Number, default: 0 },
  })
</script>

<template>
  <BaseRanking :placement="placement" :subtitle="subtitle" :title="model.display_name">

    <template #avatar>
      <BasePlayerAvatar class="text-display-large" :model-value="model" size="196" />
    </template>

  </BaseRanking>
</template>
