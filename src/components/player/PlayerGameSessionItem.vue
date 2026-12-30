<script setup lang="ts">
  import type { GameSessionPlayer } from '@/models'
  import { useGameStore } from '@/stores/game'
  import { useGameSessionStore } from '@/stores/game-session'

  const model = defineModel<GameSessionPlayer>({ required: true })

  const gameSessionStore = useGameSessionStore()
  const gameStore = useGameStore()

  const gameSession = computed(() => gameSessionStore.findById(model.value.game_session_id))
  const game = computed(() => gameStore.findById(gameSession.value?.game_id ?? ''))

  const placementColor = computed(() => {
    if (!model.value.placement) return
    if (model.value.placement === 1) return 'amber'
    if (model.value.placement === 2) return 'blue-grey'
    if (model.value.placement === 3) return 'brown'
  })

  const placementIcon = computed(() => {
    if (!model.value.placement) return
    if (model.value.placement <= 3) return 'mdi-crown'
  })

</script>

<template>
  <tr class="text-no-wrap">
    <td>
      <template v-if="gameSession?.played_at">

        {{ $d(new Date(gameSession.played_at), 'fullDateWithWeekday') }}
      </template>
    </td>

    <td>
      <BaseGameChip v-if="game" :model-value="game" />
    </td>

    <td>
      {{ model.score }}
    </td>

    <td>
      <v-icon class="mr-2" :color="placementColor" :icon="placementIcon" />
      {{ model.placement }}
    </td>
  </tr>
</template>

<style scoped>
  tr > td {
      height: 64px;
  }
</style>
