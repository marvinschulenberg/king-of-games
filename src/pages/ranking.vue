<script setup lang="ts">
  import type { PlayerStats } from '@/models'
  import { usePlayerStore } from '@/stores/player'
  import { usePlayerStatsStore } from '@/stores/player-stats'

  const playerStore = usePlayerStore()
  const playerStatsStore = usePlayerStatsStore()
  const allMaxWinratePlayerStats = ref<PlayerStats[]>([])
  const allMaxGamesPlayedPlayerStats = ref<PlayerStats[]>([])
  const allMaxGamesWonPlayerStats = ref<PlayerStats[]>([])
  const allMaxAvgPlacementPlayerStats = ref<PlayerStats[]>([])

  onMounted(async () => {
    await fetchAll()
  })

  async function fetchAll () {
    await Promise.all([
      fetchAllMaxWinratePlayer(),
      fetchAllMaxGamesWonPlayer(),
      fetchAllMaxGamesPlayedPlayer(),
      fetchAllMaxAvgPlacementPlayer(),
    ])
  }

  async function fetchAllMaxWinratePlayer () {
    allMaxWinratePlayerStats.value = await playerStatsStore.getAllPlayerStatsMaxWinrate()

    await Promise.all(allMaxWinratePlayerStats.value.map(el => playerStore.getPlayerById(el.player_id)))
  }

  async function fetchAllMaxAvgPlacementPlayer () {
    allMaxAvgPlacementPlayerStats.value = await playerStatsStore.getAllPlayerStatsMaxAvgPlacement()

    await Promise.all(allMaxAvgPlacementPlayerStats.value.map(el => playerStore.getPlayerById(el.player_id)))
  }

  async function fetchAllMaxGamesPlayedPlayer () {
    allMaxGamesPlayedPlayerStats.value = await playerStatsStore.getAllPlayerStatsMaxGamesPlayed()

    await Promise.all(allMaxGamesPlayedPlayerStats.value.map(el => playerStore.getPlayerById(el.player_id)))
  }

  async function fetchAllMaxGamesWonPlayer () {
    allMaxGamesWonPlayerStats.value = await playerStatsStore.getAllPlayerStatsMaxGamesWon()

    await Promise.all(allMaxGamesWonPlayerStats.value.map(el => playerStore.getPlayerById(el.player_id)))
  }
</script>

<template>
  <MainLayout>
    <v-container>

      <v-row class="ma-4">
        <v-col v-if="allMaxWinratePlayerStats.length > 0" cols="12">
          <BaseSubheader :text="$t('ranking.max_winrate')" />

          <v-slide-group scroll-snap="center">
            <v-slide-group-item v-for="(playerStats, index) in allMaxWinratePlayerStats" :key="playerStats.player_id">
              <BasePlayerRanking
                v-if="playerStore.findById(playerStats.player_id)"
                :model-value="playerStore.findById(playerStats.player_id)!"
                :placement="index + 1"
                :subtitle="$t('base.player.winrate', (playerStats.winrate ?? 0) * 100)"
              />
            </v-slide-group-item>
          </v-slide-group>
        </v-col>

        <v-col v-if="allMaxAvgPlacementPlayerStats.length > 0" cols="12">
          <BaseSubheader :text="$t('ranking.max_avg_placement')" />

          <v-slide-group scroll-snap="center">
            <v-slide-group-item v-for="(playerStats, index) in allMaxAvgPlacementPlayerStats" :key="playerStats.player_id">
              <BasePlayerRanking
                v-if="playerStore.findById(playerStats.player_id)"
                :model-value="playerStore.findById(playerStats.player_id)!"
                :placement="index + 1"
                :subtitle="$t('base.player.placement', playerStats.avg_placement ?? 0)"
              />
            </v-slide-group-item>
          </v-slide-group>
        </v-col>

        <v-col v-if="allMaxGamesWonPlayerStats.length > 0" cols="12">
          <BaseSubheader :text="$t('ranking.max_games_won')" />

          <v-slide-group scroll-snap="center">
            <v-slide-group-item v-for="(playerStats, index) in allMaxGamesWonPlayerStats" :key="playerStats.player_id">
              <BasePlayerRanking
                v-if="playerStore.findById(playerStats.player_id)"
                :model-value="playerStore.findById(playerStats.player_id)!"
                :placement="index + 1"
                :subtitle="$t('base.player.games_won', playerStats.games_won ?? 0)"
              />
            </v-slide-group-item>
          </v-slide-group>
        </v-col>

        <v-col v-if="allMaxGamesPlayedPlayerStats.length > 0" cols="12">
          <BaseSubheader :text="$t('ranking.max_games_played')" />

          <v-slide-group scroll-snap="center">
            <v-slide-group-item v-for="(playerStats, index) in allMaxGamesPlayedPlayerStats" :key="playerStats.player_id">
              <BasePlayerRanking
                v-if="playerStore.findById(playerStats.player_id)"
                :model-value="playerStore.findById(playerStats.player_id)!"
                :placement="index + 1"
                :subtitle="$t('base.player.games_played', playerStats.games_played ?? 0)"
              />
            </v-slide-group-item>
          </v-slide-group>
        </v-col>
      </v-row>
    </v-container>
  </MainLayout>
</template>
