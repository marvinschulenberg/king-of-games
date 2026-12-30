<script setup lang="ts">
  import type { GameSessionPlayer, Player } from '@/models'
  import type { DataTableHeader } from 'vuetify'
  import { useI18n } from 'vue-i18n'
  import { useSort } from '@/composables'
  import { useGameStore } from '@/stores/game'
  import { useGameSessionStore } from '@/stores/game-session'
  import { useGameSessionPlayerStore } from '@/stores/game-session-player'
  import PlayerGameSessionItem from './PlayerGameSessionItem.vue'

  const model = defineModel<Player>({ required: true })

  const gameSessionPlayerStore = useGameSessionPlayerStore()
  const gameSessionStore = useGameSessionStore()
  const gameStore = useGameStore()

  const sortComposable = useSort()
  const { t } = useI18n()

  const items = computed(() => gameSessionPlayerStore.findAllByPlayerId(model.value.id))

  const headers = computed(() => [
    {
      title: t('player.game_session.played_at'),
      align: 'start',
      sortable: true,
      key: 'played_at',
      sortRaw: sortByPlayedAt,
    },
    {
      title: t('player.game_session.game'),
      align: 'start',
      sortable: true,
      key: 'game',
      sortRaw: sortByGame,
    },
    {
      title: t('player.game_session.score'),
      align: 'start',
      sortable: true,
      key: 'score',
    },
    {
      title: t('player.game_session.placement'),
      align: 'start',
      sortable: true,
      key: 'placement',
    },
  ] as DataTableHeader[])

  function sortByPlayedAt (a?: GameSessionPlayer, b?: GameSessionPlayer) {
    return sortComposable.byString(gameSessionStore.findById(a?.game_session_id ?? '')?.played_at, gameSessionStore.findById(b?.game_session_id ?? '')?.played_at)
  }

  function sortByGame (a?: GameSessionPlayer, b?: GameSessionPlayer) {
    const aGameSession = gameSessionStore.findById(a?.game_session_id ?? '')
    const bGameSession = gameSessionStore.findById(b?.game_session_id ?? '')

    return sortComposable.byString(gameStore.findById(aGameSession?.game_id ?? '')?.display_name, gameStore.findById(bGameSession?.game_id ?? '')?.display_name)
  }

</script>

<template>
  <v-row class="ma-4">
    <v-col cols="12">

      <BaseSubheader :text="$t('player.game_session.all')" />

      <v-card class="pa-2" rounded="lg">

        <v-data-table-virtual
          :headers="headers"
          :items="items"
          :sort-by="[{ key: 'played_at', order: 'desc' }]"
        >
          <template #item="{ item }">
            <PlayerGameSessionItem :model-value="item" />
          </template>
        </v-data-table-virtual>
      </v-card>
    </v-col>
  </v-row>
</template>
