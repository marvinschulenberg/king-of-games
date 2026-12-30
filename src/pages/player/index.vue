<script lang="ts" setup>
  import { storeToRefs } from 'pinia'
  import { usePlayerStore } from '@/stores/player'
  import { usePlayerStatsStore } from '@/stores/player-stats'

  const playerStore = usePlayerStore()
  const playerStatsStore = usePlayerStatsStore()
  const { kingOfGames } = storeToRefs(playerStatsStore)

  const allPlayer = computed(() => playerStore.findAll())

  onMounted(async () => {
    await fetchAll()
  })

  async function fetchAll () {
    await Promise.all([
      playerStore.getAllPlayer(),
      playerStatsStore.getAllPlayerStats(),
      playerStatsStore.getKingOfGamesPlayerStats(),
    ])
  }
</script>

<template>
  <MainLayout>
    <BaseGrid :model-value="allPlayer">
      <template #item="{ item }">
        <BasePlayerCard
          :king-of-games="kingOfGames?.player_id === item.id"
          :model-value="item"
          :player-stats="playerStatsStore.findByPlayerId(item.id)"
        />
      </template>

      <template #add-item>
        <PlayerDialogAdd>
          <template #activator="{ props: activatorProps }">
            <BaseAddCard v-bind="activatorProps" />
          </template>
        </PlayerDialogAdd>
      </template>
    </BaseGrid>
  </MainLayout>
</template>
