<script lang="ts" setup>
  import { useGameStore } from '@/stores/game'
  import { useGameStatsStore } from '@/stores/game-stats'

  const gameStore = useGameStore()
  const gameStatsStore = useGameStatsStore()

  const allGame = computed(() => gameStore.findAll())

  onMounted(async () => {
    await Promise.all([
      gameStore.getAllGame(),
      gameStatsStore.getAllGameStats(),
    ])
  })

</script>

<template>
  <MainLayout>
    <BaseGrid :model-value="allGame">
      <template #item="{ item }">
        <BaseGameCard :game-stats="gameStatsStore.findByGameId(item.id)" :model-value="item" />
      </template>

      <template #add-item>
        <GameDialogAdd>
          <template #activator="{ props: activatorProps }">
            <BaseAddCard v-bind="activatorProps" />
          </template>
        </GameDialogAdd>
      </template>
    </BaseGrid>
  </MainLayout>
</template>
