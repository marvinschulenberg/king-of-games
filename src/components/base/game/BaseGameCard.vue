<script setup lang="ts">
  import type { Game, GameStats } from '@/models'
  import { useDuration } from '@/composables'

  const model = defineModel<Game>({ required: true })

  defineProps({
    size: { type: [Number, String], default: 256 },
    gameStats: { type: Object as PropType<GameStats>, default: undefined },
  })

  const durationComposable = useDuration()

</script>

<template>
  <v-card
    :height="size"
    rounded="lg"
    :to="`/game/${model.name}`"
  >
    <BaseGameImage
      class="align-end"
      gradient="to bottom, rgba(var(--v-theme-background),.1), rgba(var(--v-theme-background),1)"
      :height="size"
      :model-value="model"
    >
      <v-card-title>
        <span class="mr-2">{{ model.display_name }}</span>

        <template v-if="gameStats">
          <span v-if="gameStats.games_played" class="text-title-small text-medium-emphasis mr-2">{{ $t('base.game.games_played', gameStats.games_played) }}</span>
          <span v-if="gameStats.latest_played_at" class="text-title-small text-medium-emphasis mr-2">{{ durationComposable.format(gameStats.latest_played_at) }}</span>
        </template>
      </v-card-title>

    </BaseGameImage>

  </v-card>
</template>
