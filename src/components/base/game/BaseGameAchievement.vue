<script setup lang="ts">
  import type { Game } from '@/models'

  const model = defineModel<Game>({ required: true })

  defineProps({
    subtitle: { type: String, default: undefined },
  })
</script>

<template>
  <BaseAchievement :subtitle="subtitle" :title="model.display_name">

    <template #avatar>
      <BaseGameAvatar :model-value="model" size="128" />
    </template>

  </BaseAchievement>
</template>
