<script setup lang="ts">
  import type { Player } from '@/models'

  const model = defineModel<Player>({ required: true })

  defineProps({
    subtitle: { type: String, default: undefined },
    avatarSize: { type: [Number, String], default: 128 },
  })
</script>

<template>
  <BaseAchievement :subtitle="subtitle" :title="model.display_name">

    <template v-if="$slots.top" #top>
      <slot name="top" />
    </template>

    <template #avatar>
      <BasePlayerAvatar class="text-display-small" :model-value="model" :size="avatarSize" />
    </template>

  </BaseAchievement>
</template>
