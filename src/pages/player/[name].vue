<script setup lang="ts">
  import { useGameStore } from '@/stores/game'
  import { useGameSessionStore } from '@/stores/game-session'
  import { useGameSessionPlayerStore } from '@/stores/game-session-player'
  import { usePlayerStore } from '@/stores/player'
  import { usePlayerStatsStore } from '@/stores/player-stats'

  const playerStore = usePlayerStore()
  const playerStatsStore = usePlayerStatsStore()

  const gameSessionPlayerStore = useGameSessionPlayerStore()
  const gameSessionStore = useGameSessionStore()
  const gameStore = useGameStore()

  const router = useRouter()
  const route = useRoute()

  const name = computed(() => route.params.name)
  const player = computed(() => playerStore.findByName(name.value))
  const playerStats = computed(() => playerStatsStore.findByPlayerId(player.value?.id ?? ''))
  const allGameSessionPlayer = computed(() => gameSessionPlayerStore.findAllByPlayerId(player.value?.id ?? ''))
  const allGameSession = computed(() => allGameSessionPlayer.value.map(el => gameSessionStore.findById(el.game_session_id)).filter(el => !!el))

  onMounted(async () => {
    await fetchAll()
  })

  async function fetchAll () {
    await playerStore.getPlayerByName(name.value)
    if (!player.value) {
      await router.replace('/not-found')
      return
    }

    await fetchPlayerStats()
    await fetchAllGameSessionPlayer()
  }

  async function fetchPlayerStats () {
    if (!player.value) return

    await Promise.all([
      playerStatsStore.getPlayerStatsByPlayerId(player.value.id),
      playerStatsStore.getKingOfGamesPlayerStats(),
    ])

    const calls = []
    if (playerStats.value?.max_winrate_game_id) calls.push(gameStore.getGameById(playerStats.value.max_winrate_game_id))
    if (playerStats.value?.max_played_game_id) calls.push(gameStore.getGameById(playerStats.value.max_played_game_id))
    if (playerStats.value?.max_wins_game_id) calls.push(gameStore.getGameById(playerStats.value.max_wins_game_id))

    await Promise.all(calls)
  }

  async function fetchAllGameSessionPlayer () {
    if (!player.value) return

    await gameSessionPlayerStore.getAllGameSessionPlayerByPlayerId(player.value.id)

    await Promise.all(allGameSessionPlayer.value.map(el => gameSessionStore.getGameSessionById(el.game_session_id)))

    await Promise.all(allGameSession.value.map(el => gameStore.getGameById(el.game_id)))
  }
</script>

<template>
  <MainLayout>
    <template v-if="player">
      <PlayerHeader :model-value="player" />

      <PlayerAchievement :model-value="player" />

      <PlayerGameSession :model-value="player" />
    </template>
  </MainLayout>
</template>
