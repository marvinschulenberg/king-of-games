<script setup lang="ts">
  import type { Game, GameStats } from '@/models'
  import { useDuration } from '@/composables'

  const model = defineModel<Game>({ required: true })

  defineProps({
    size: { type: [Number, String], default: 256 },
    gameStats: { type: Object as PropType<GameStats>, default: undefined },
    stacked: { type: Boolean, default: true },
  })

  const durationComposable = useDuration()

</script>

<template>
  <v-card
    :height="stacked ? size : '100%'"
    rounded="lg"
    :to="`/game/${model.name}`"
  >
    <v-row no-gutters>
      <v-col>
        <BaseGameImage
          class="align-end"
          :gradient="stacked ? 'to bottom, rgba(var(--v-theme-background),.1), rgba(var(--v-theme-background),1)' : undefined"
          :height="stacked ? size : Number(size) / 2"
          :model-value="model"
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
        cols="8"
        lg="11"
        md="10"
        sm="9"
      >
        <V-card-item class="h-100 d-flex align-center">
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
