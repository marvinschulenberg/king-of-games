<script lang="ts" setup>
  import { useSearch } from '@/composables'
  import { useGameStore } from '@/stores/game'
  import { useGameStatsStore } from '@/stores/game-stats'

  const gameStore = useGameStore()
  const gameStatsStore = useGameStatsStore()

  const { search, byDisplayName } = useSearch()

  const grid = ref(true)
  const allGame = computed(() => byDisplayName(gameStore.findAll()))

  onMounted(async () => {
    await Promise.all([
      gameStore.getAllGame(),
      gameStatsStore.getAllGameStats(),
    ])
  })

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

    <BaseGrid :mode="grid ? 'grid' : 'list'" :model-value="allGame">
      <template #item="{ item }">
        <BaseGameCard :game-stats="gameStatsStore.findByGameId(item.id)" :model-value="item" :stacked="grid" />
      </template>

      <template #add-item>
        <GameDialogAdd>
          <template #activator="{ props: activatorProps }">
            <BaseAddCard v-bind="activatorProps" :stacked="grid" />
          </template>
        </GameDialogAdd>
      </template>
    </BaseGrid>
  </MainLayout>
</template>
