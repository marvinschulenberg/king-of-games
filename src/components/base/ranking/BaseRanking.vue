<script setup lang="ts">

  const props = defineProps({
    title: { type: String, required: true },
    subtitle: { type: String, default: undefined },
    placement: { type: Number, default: 0 },
  })

  const color = computed(() => {
    if (props.placement === 1) return '#FFC107'
    if (props.placement === 2) return '#607D8B'
    if (props.placement === 3) return '#795548'
  })
</script>

<template>
  <v-card
    class="pa-4 ma-4"
    color="background"
    height="512"
    min-width="256"
    rounded="xl"
    :style="`--v-ranking-outline-color: ${color}`"
    width="100%"
  >

    <template #image>
      <v-sheet class="w-100 h-100 " color="surface" />
    </template>

    <BaseRankingPlacement location="top start" :model-value="placement" />

    <v-card-item class="d-flex justify-center">
      <v-avatar-group
        border="md surface opacity-100"
        :limit="3"
      >
        <slot name="avatar" />
      </v-avatar-group>
    </v-card-item>

    <v-card-title class="text-center text-headline-large">
      {{ title }}
    </v-card-title>

    <v-card-subtitle class="text-center text-title-medium">
      {{ subtitle }}
    </v-card-subtitle>

    <BaseRankingPlacement location="bottom end" :model-value="placement" />

  </v-card>
</template>

<style scoped>
  .v-card {
      --v-ranking-outline-width: 8px;
      outline: var(--v-ranking-outline-width) ridge var(--v-ranking-outline-color);
  }

  .v-sheet {
    border-radius: 192px;
    outline: calc(var(--v-ranking-outline-width) / 2) ridge var(--v-ranking-outline-color);
  }
</style>
