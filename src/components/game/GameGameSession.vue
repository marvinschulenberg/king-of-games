<script setup lang="ts">
  import type { Game, GameSession } from '@/models'
  import type { DataTableHeader } from 'vuetify'
  import { useI18n } from 'vue-i18n'
  import { useSort } from '@/composables'
  import { useGameSessionStore } from '@/stores/game-session'
  import { useGameSessionPlayerStore } from '@/stores/game-session-player'

  const model = defineModel<Game>({ required: true })

  const gameSessionStore = useGameSessionStore()
  const gameSessionPlayerStore = useGameSessionPlayerStore()

  const { t } = useI18n()
  const sortComposable = useSort()

  const items = computed(() => gameSessionStore.findAllByGameId(model.value.id))

  const headers = computed(() => [
    {
      title: t('game.game_session.played_at'),
      align: 'start',
      sortable: true,
      key: 'played_at',
    },
    {
      title: t('game.game_session.players'),
      align: 'start',
      sortable: false,
      key: 'players',
    },
    {
      title: t('game.game_session.winners'),
      align: 'start',
      sortable: false,
      key: 'winners',
    },
    {
      title: t('game.game_session.score'),
      align: 'start',
      sortable: true,
      key: 'score',
      sortRaw: sortByScore,
    },
  ] as DataTableHeader[])
  const visibleHeaders = computed(() => model.value.score ? headers.value : headers.value.filter(el => el.key !== 'score'))

  function sortByScore (a?: GameSession, b?: GameSession) {
    const aGameSessionPlayer = gameSessionPlayerStore.findAllByGameSessionId(a?.id ?? '').find(el => el.placement === 1)
    const bGameSessionPlayer = gameSessionPlayerStore.findAllByGameSessionId(b?.id ?? '').find(el => el.placement === 1)

    return sortComposable.byNumber(aGameSessionPlayer?.score, bGameSessionPlayer?.score)
  }
</script>

<template>
  <v-row class="ma-4">
    <v-col cols="12">

      <BaseSubheader :text="$t('game.game_session.all')" />

      <v-card rounded="lg">
        <v-data-table-virtual
          :headers="visibleHeaders"
          :items="items"
          :sort-by="[{ key: 'played_at', order: 'desc' }]"
        >
          <template #item="{ item }">
            <GameGameSessionItem :game="model" :model-value="item" />
          </template>
        </v-data-table-virtual>
      </v-card>
    </v-col>
  </v-row>
</template>
