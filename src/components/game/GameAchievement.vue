<script setup lang="ts">
  import type { Game } from '@/models'
  import { useGameStatsStore } from '@/stores/game-stats'
  import { usePlayerStore } from '@/stores/player'

  const model = defineModel<Game>({ required: true })

  const gameStatsStore = useGameStatsStore()
  const playerStore = usePlayerStore()

  const gameStats = computed(() => gameStatsStore.findByGameId(model.value.id))
  const maxAvgPlacementPlayer = computed(() => playerStore.findById(gameStats.value?.max_avg_placement_player_id ?? ''))
  const maxAvgScorePlayer = computed(() => playerStore.findById(gameStats.value?.max_avg_score_player_id ?? ''))
  const maxWinratePlayer = computed(() => playerStore.findById(gameStats.value?.max_winrate_player_id ?? ''))
  const maxWinsPlayer = computed(() => playerStore.findById(gameStats.value?.max_wins_player_id ?? ''))

  const cols = computed(() => (3 + (model.value.score ? 1 : 0)))
  const lgCols = computed(() => 12 / cols.value)
</script>

<template>
  <v-row class="ma-4">
    <v-col cols="12" :lg="lgCols">

      <BaseSubheader :text="$t('game.achievement.max_wins_player')" />

      <BasePlayerAchievement v-if="maxWinsPlayer && gameStats?.max_wins_player" :model-value="maxWinsPlayer" :subtitle="$t('base.player.games_won', gameStats.max_wins_player)" />
      <BaseAchievementPlaceholder v-else />
    </v-col>

    <v-col cols="12" :lg="lgCols">

      <BaseSubheader :text="$t('game.achievement.max_winrate_player')" />

      <BasePlayerAchievement v-if="maxWinratePlayer && gameStats?.max_winrate_player" :model-value="maxWinratePlayer" :subtitle="$t('base.player.winrate', gameStats.max_winrate_player * 100)" />
      <BaseAchievementPlaceholder v-else />
    </v-col>

    <v-col cols="12" :lg="lgCols">

      <BaseSubheader :text="$t('game.achievement.max_avg_score_player')" />

      <BasePlayerAchievement v-if="maxAvgScorePlayer && gameStats?.max_avg_score_player" :model-value="maxAvgScorePlayer" :subtitle="gameStats.max_avg_score_player.toFixed(0)" />
      <BaseAchievementPlaceholder v-else />
    </v-col>

    <v-col cols="12" :lg="lgCols">

      <BaseSubheader :text="$t('game.achievement.max_avg_placement_player')" />

      <BasePlayerAchievement v-if="maxAvgPlacementPlayer && gameStats?.max_avg_placement_player" :model-value="maxAvgPlacementPlayer" :subtitle="$t('base.player.placement', gameStats.max_avg_placement_player)" />
      <BaseAchievementPlaceholder v-else />
    </v-col>
  </v-row>
</template>
