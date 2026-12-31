<script setup lang="ts">
  import type { Game, GameStats } from '@/models'
  import { useDuration } from '@/composables'

  const model = defineModel<Game>({ required: true })

  defineProps({
    gameStats: { type: Object as PropType<GameStats>, default: undefined },
    stacked: { type: Boolean, default: true },
  })

  const durationComposable = useDuration()

</script>

<template>
  <v-card
    :height="stacked ? 256 : 128"
    rounded="lg"
    :to="`/game/${model.name}`"
  >
    <v-row align="center" class="h-100" no-gutters>
      <v-col :cols="stacked ? 12 : 'auto'">
        <BaseGameImage
          class="align-end"
          :gradient="stacked ? 'to bottom, rgba(var(--v-theme-background),.1), rgba(var(--v-theme-background),1)' : undefined"
          :height="stacked ? 256 : 128"
          :model-value="model"
          :width="stacked ? undefined : 128"
        >
          <v-card-title v-if="stacked">
            <span class="mr-2">{{ model.display_name }}</span>

            <template v-if="gameStats">
              <span v-if="gameStats.games_played" class="text-title-small text-medium-emphasis mr-2">{{ $t('base.game.games_played', gameStats.games_played) }}</span>
              <span v-if="gameStats.latest_played_at" class="text-title-small text-medium-emphasis mr-2">{{ durationComposable.format(gameStats.latest_played_at) }}</span>
            </template>
          </v-card-title>
        </BaseGameImage>
      </v-col>

      <v-col
        v-if="!stacked"
      >
        <V-card-item>
          <v-card-title>{{ model.display_name }}</v-card-title>

          <v-card-subtitle>
            <template v-if="gameStats">
              <span v-if="gameStats.games_played" class="text-title-small text-medium-emphasis mr-2">{{ $t('base.game.games_played', gameStats.games_played) }}</span>
              <span v-if="gameStats.latest_played_at" class="text-title-small text-medium-emphasis mr-2">{{ durationComposable.format(gameStats.latest_played_at) }}</span>
            </template>
          </v-card-subtitle>
        </V-card-item>
      </v-col>
    </v-row>

  </v-card>
</template>
