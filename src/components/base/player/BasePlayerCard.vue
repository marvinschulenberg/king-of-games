<script setup lang="ts">
  import type { Player, PlayerStats } from '@/models'

  const model = defineModel<Player>({ required: true })

  defineProps({
    playerStats: { type: Object as PropType<PlayerStats>, default: undefined },
    kingOfGames: { type: Boolean, default: false },
    size: { type: [String, Number], default: 256 },
    stacked: { type: Boolean, default: false },
  })

</script>

<template>
  <v-card
    :height="stacked ? size : '100%'"
    rounded="lg"
    :to="`/player/${model.name}`"
  >
    <v-row no-gutters>
      <v-col :cols="stacked ? 12 : 'auto'">
        <v-card-item class="d-flex justify-center">
          <BasePlayerAvatar class="text-display-small" :model-value="model" :size="Number(size) / 2" />
        </v-card-item>
      </v-col>

      <v-col :cols="stacked ? 12 : 6" :lg="stacked ? 12 : 10" :sm="stacked ? 12 : 8">
        <v-card-item class="h-100 d-flex align-center">
          <v-card-subtitle>
            <template v-if="kingOfGames">
              <v-icon class="mr-2" color="amber" icon="mdi-crown" />
              <span>{{ $t('base.player.king_of_games') }}</span>
            </template>
          </v-card-subtitle>

          <v-card-title>
            {{ model.display_name }}
          </v-card-title>

          <v-card-subtitle v-if="playerStats">
            <span v-if="playerStats.games_played" class="mr-2">{{ $t('base.player.games_played', playerStats.games_played) }}</span>
            <span v-if="playerStats.games_won" class="mr-2">{{ $t('base.player.games_won', playerStats.games_won) }}</span>
            <span v-if="playerStats.winrate" class="mr-2">{{ $t('base.player.winrate', playerStats.winrate * 100) }}</span>
            <span v-if="playerStats.avg_placement" class="mr-2">{{ $t('base.player.placement', playerStats.avg_placement) }}</span>
          </v-card-subtitle>
        </v-card-item>
      </v-col>
    </v-row>

  </v-card>
</template>
