<script setup lang="ts">
  import type { Game, GameSession } from '@/models'
  import { useDisplay } from 'vuetify'
  import { useGameSessionPlayerStore } from '@/stores/game-session-player'
  import { usePlayerStore } from '@/stores/player'

  const model = defineModel<GameSession>({ required: true })

  defineProps({
    game: { type: Object as PropType<Game>, required: true },
  })

  const playerStore = usePlayerStore()
  const gameSessionPlayerStore = useGameSessionPlayerStore()

  const { mobile } = useDisplay()

  const allGameSessionPlayer = computed(() => gameSessionPlayerStore.findAllByGameSessionId(model.value.id))
  const allPlayer = computed(() => allGameSessionPlayer.value.map(el => playerStore.findById(el.player_id)).filter(el => !!el))
  const allPlayerWins = computed(() => allGameSessionPlayer.value.filter(el => el.placement === 1).map(el => playerStore.findById(el.player_id)).filter(el => !!el))
  const scoreWin = computed(() => allGameSessionPlayer.value.find(el => el.placement === 1)?.score)

</script>

<template>
  <tr class="text-no-wrap">
    <td>
      <template v-if="model.played_at">
        {{ $d(new Date(model.played_at), 'fullDateWithWeekday') }}
      </template>
    </td>

    <td>
      <v-avatar-group
        border="md surface opacity-100"
        :items="allPlayer"
        :limit="mobile ? 3 : 5"
      >
        <template #item="{ props }">
          <BasePlayerAvatar :model-value="props" />
        </template>
      </v-avatar-group>
    </td>

    <td>
      <v-avatar-group
        border="md surface opacity-100"
        :items="allPlayerWins"
        :limit="mobile ? 3 : 5"
      >
        <template #item="{ props }">
          <BasePlayerAvatar :model-value="props" />
        </template>
      </v-avatar-group>
    </td>

    <td v-if="game.score">
      {{ scoreWin }}
    </td>
  </tr>
</template>

<style scoped>
    tr > td {
        height: 64px;
    }
</style>
