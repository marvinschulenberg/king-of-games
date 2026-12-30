<script setup lang="ts">
  import { useGameStore } from '@/stores/game'
  import { useGameSessionStore } from '@/stores/game-session'
  import { useGameSessionPlayerStore } from '@/stores/game-session-player'
  import { useGameStatsStore } from '@/stores/game-stats'
  import { usePlayerStore } from '@/stores/player'

  const gameStore = useGameStore()
  const gameStatsStore = useGameStatsStore()
  const gameSessionStore = useGameSessionStore()
  const gameSessionPlayerStore = useGameSessionPlayerStore()
  const playerStore = usePlayerStore()

  const router = useRouter()
  const route = useRoute()

  const name = computed(() => route.params.name)
  const game = computed(() => gameStore.findByName(name.value))
  const gameStats = computed(() => gameStatsStore.findByGameId(game.value?.id ?? ''))
  const allGameSession = computed(() => gameSessionStore.findAllByGameId(game.value?.id ?? ''))
  const allGameSessionPlayer = computed(() => allGameSession.value.flatMap(el => gameSessionPlayerStore.findAllByGameSessionId(el.id)))

  onMounted(async () => {
    await fetchAll()
  })

  async function fetchAll () {
    await gameStore.getGameByName(name.value)
    if (!game.value) await router.replace('/not-found')

    await fetchGameStats()
    await fetchAllGameSession()
  }

  async function fetchGameStats () {
    if (!game.value) return

    await gameStatsStore.getGameStatsByGameId(game.value.id)

    const calls = []
    if (gameStats.value?.max_avg_placement_player_id) calls.push(playerStore.getPlayerById(gameStats.value.max_avg_placement_player_id))
    if (gameStats.value?.max_avg_score_player_id) calls.push(playerStore.getPlayerById(gameStats.value.max_avg_score_player_id))
    if (gameStats.value?.max_winrate_player_id) calls.push(playerStore.getPlayerById(gameStats.value.max_winrate_player_id))
    if (gameStats.value?.max_wins_player_id) calls.push(playerStore.getPlayerById(gameStats.value.max_wins_player_id))

    await Promise.all(calls)
  }

  async function fetchAllGameSession () {
    if (!game.value) return

    await gameSessionStore.getGameSessionByGameId(game.value.id)

    await Promise.all(allGameSession.value.map(el => gameSessionPlayerStore.getAllGameSessionPlayerByGameSessionId(el.id)))

    await Promise.all(allGameSessionPlayer.value.map(el => playerStore.getPlayerById(el.player_id)))
  }

</script>

<template>
  <MainLayout>
    <template v-if="game">
      <GameHeader :model-value="game" />

      <GameAchievement :model-value="game" />

      <GameGameSession :model-value="game" />
    </template>

  </MainLayout>
</template>
