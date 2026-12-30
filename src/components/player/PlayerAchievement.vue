<script setup lang="ts">
  import type { Player } from '@/models'
  import { useGameStore } from '@/stores/game'
  import { usePlayerStatsStore } from '@/stores/player-stats'

  const model = defineModel<Player>({ required: true })

  const playerStatsStore = usePlayerStatsStore()
  const gameStore = useGameStore()

  const playerStats = computed(() => playerStatsStore.findByPlayerId(model.value.id))
  const maxPlayedGame = computed(() => gameStore.findById(playerStats.value?.max_played_game_id ?? ''))
  const maxWinsGame = computed(() => gameStore.findById(playerStats.value?.max_wins_game_id ?? ''))
  const maxWinrateGame = computed(() => gameStore.findById(playerStats.value?.max_winrate_game_id ?? ''))
</script>

<template>
  <v-row class="ma-4">
    <v-col cols="12" lg="4">

      <BaseSubheader :text="$t('player.achievement.max_played_game')" />

      <BaseGameAchievement v-if="maxPlayedGame && playerStats?.max_played_game" :model-value="maxPlayedGame" :subtitle="$t('base.player.games_played', playerStats.max_played_game)" />
      <BaseAchievementPlaceholder v-else />
    </v-col>

    <v-col cols="12" lg="4">

      <BaseSubheader :text="$t('player.achievement.max_wins_game')" />

      <BaseGameAchievement v-if="maxWinsGame && playerStats?.max_wins_game" :model-value="maxWinsGame" :subtitle="$t('base.player.games_won', playerStats.max_wins_game)" />
      <BaseAchievementPlaceholder v-else />
    </v-col>

    <v-col cols="12" lg="4">

      <BaseSubheader :text="$t('player.achievement.max_winrate_game')" />

      <BaseGameAchievement v-if="maxWinrateGame && playerStats?.max_winrate_game" :model-value="maxWinrateGame" :subtitle="$t('base.player.winrate', playerStats.max_winrate_game * 100)" />
      <BaseAchievementPlaceholder v-else />
    </v-col>

  </v-row>
</template>
