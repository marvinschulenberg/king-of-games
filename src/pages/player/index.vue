<script lang="ts" setup>
  import { storeToRefs } from 'pinia'
  import { useSearch } from '@/composables'
  import { usePlayerStore } from '@/stores/player'
  import { usePlayerStatsStore } from '@/stores/player-stats'

  const playerStore = usePlayerStore()
  const playerStatsStore = usePlayerStatsStore()
  const { kingOfGames } = storeToRefs(playerStatsStore)

  const { search, byDisplayName } = useSearch()

  const grid = ref(true)
  const allPlayer = computed(() => byDisplayName(playerStore.findAll()))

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
    <v-row class="ma-4">
      <v-col cols="12">
        <BaseSeachInput v-model="search">
          <template #append>
            <v-btn :icon="grid ? 'mdi-view-list' : 'mdi-view-grid'" size="large" @click="grid = !grid" />
          </template>
        </BaseSeachInput>
      </v-col>
    </v-row>

    <BaseGrid :mode="grid ? 'grid' : 'list'" :model-value="allPlayer">
      <template #item="{ item }">
        <BasePlayerCard
          :king-of-games="kingOfGames?.player_id === item.id"
          :model-value="item"
          :player-stats="playerStatsStore.findByPlayerId(item.id)"
          :stacked="grid"
        />
      </template>

      <template #add-item>
        <PlayerDialogAdd>
          <template #activator="{ props: activatorProps }">
            <BaseAddCard v-bind="activatorProps" :stacked="grid" />
          </template>
        </PlayerDialogAdd>
      </template>
    </BaseGrid>
  </MainLayout>
</template>
