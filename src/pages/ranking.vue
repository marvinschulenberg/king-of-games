<script setup lang="ts">
  import type { PlayerStats } from '@/models'
  import { useI18n } from 'vue-i18n'
  import { usePlayerStore } from '@/stores/player'
  import { usePlayerStatsStore } from '@/stores/player-stats'

  const playerStore = usePlayerStore()
  const playerStatsStore = usePlayerStatsStore()
  const allMaxWinratePlayerStats = ref<PlayerStats[]>([])
  const allMaxGamesPlayedPlayerStats = ref<PlayerStats[]>([])
  const allMaxGamesWonPlayerStats = ref<PlayerStats[]>([])
  const allMaxAvgPlacementPlayerStats = ref<PlayerStats[]>([])

  const { t } = useI18n()

  const year = ref<number>(-1)
  const allYear = computed(() => {
    const ret = [{ title: t('ranking.year_all'), value: -1 }]
    for (let i = 2010; i <= 2050; i++) {
      ret.push({ title: i.toString(), value: i })
    }
    return ret
  })

  onMounted(async () => {
    await fetchAll()
  })

  watch(year, async () => {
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
    allMaxWinratePlayerStats.value = await playerStatsStore.getAllPlayerStatsMaxWinrate(year.value > 0 ? year.value : undefined)

    await Promise.all(allMaxWinratePlayerStats.value.map(el => playerStore.getPlayerById(el.player_id)))
  }

  async function fetchAllMaxAvgPlacementPlayer () {
    allMaxAvgPlacementPlayerStats.value = await playerStatsStore.getAllPlayerStatsMaxAvgPlacement(year.value > 0 ? year.value : undefined)

    await Promise.all(allMaxAvgPlacementPlayerStats.value.map(el => playerStore.getPlayerById(el.player_id)))
  }

  async function fetchAllMaxGamesPlayedPlayer () {
    allMaxGamesPlayedPlayerStats.value = await playerStatsStore.getAllPlayerStatsMaxGamesPlayed(year.value > 0 ? year.value : undefined)

    await Promise.all(allMaxGamesPlayedPlayerStats.value.map(el => playerStore.getPlayerById(el.player_id)))
  }

  async function fetchAllMaxGamesWonPlayer () {
    allMaxGamesWonPlayerStats.value = await playerStatsStore.getAllPlayerStatsMaxGamesWon(year.value > 0 ? year.value : undefined)

    await Promise.all(allMaxGamesWonPlayerStats.value.map(el => playerStore.getPlayerById(el.player_id)))
  }
</script>

<template>
  <MainLayout>
    <v-container>
      <v-row class="ma-4">
        <v-col />

        <v-col cols="auto">
          <v-select v-model="year" hide-details :items="allYear" />
        </v-col>
      </v-row>

      <v-row class="ma-4">

        <v-col cols="12">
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

            <v-slide-group-item v-for="n in 3 - allMaxWinratePlayerStats.length" :key="n">
              <BaseRankingPlaceholder />
            </v-slide-group-item>
          </v-slide-group>
        </v-col>

        <v-col cols="12">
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

            <v-slide-group-item v-for="n in 3 - allMaxAvgPlacementPlayerStats.length" :key="n">
              <BaseRankingPlaceholder />
            </v-slide-group-item>
          </v-slide-group>
        </v-col>

        <v-col cols="12">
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

            <v-slide-group-item v-for="n in 3 - allMaxGamesWonPlayerStats.length" :key="n">
              <BaseRankingPlaceholder />
            </v-slide-group-item>
          </v-slide-group>
        </v-col>

        <v-col cols="12">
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

            <v-slide-group-item v-for="n in 3 - allMaxGamesPlayedPlayerStats.length" :key="n">
              <BaseRankingPlaceholder />
            </v-slide-group-item>
          </v-slide-group>
        </v-col>
      </v-row>
    </v-container>
  </MainLayout>
</template>
