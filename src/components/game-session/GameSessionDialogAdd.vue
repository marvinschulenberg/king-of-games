<script setup lang="ts">
  import type { Game, GameSession, GameSessionPlayer, Player } from '@/models'
  import { storeToRefs } from 'pinia'
  import { useDate, useValidator } from '@/composables'
  import { useGameSessionStore } from '@/stores/game-session'
  import { usePlayerStore } from '@/stores/player'

  const model = defineModel<boolean>({ default: false })

  const props = defineProps({
    game: { type: Object as PropType<Game>, required: true },
  })

  const playerStore = usePlayerStore()
  const { loading: loadingPlayer } = storeToRefs(playerStore)
  const gameSessionStore = useGameSessionStore()
  const { loading: loadingGameSession } = storeToRefs(gameSessionStore)

  const validatorComposable = useValidator()
  const dateComposable = useDate()

  const gameSession = ref<GameSession>({ game_id: props.game.id, played_at: dateComposable.toISODateString(new Date()) } as GameSession)
  const allGameSessionPlayer = ref<GameSessionPlayer[]>([])
  const allPlayers = computed(() => playerStore.findAll())
  const allSelectedPlayer = ref<Player[]>([])

  const allPlacement = computed(() => Array.from({ length: allSelectedPlayer.value.length }, (_, i) => i + 1))

  const valid = ref(false)
  const loading = computed(() => loadingPlayer.value || loadingGameSession.value)

  onMounted(async () => {
    await playerStore.getAllPlayer()
  })

  function getIconColor (placement: number) {
    if (placement === 1) return 'amber'
    if (placement === 2) return 'blue-grey'
    if (placement === 3) return 'brown'
  }

  function getIcon (placement: number) {
    if (placement <= 3) return 'mdi-crown'
  }

  function clear () {
    gameSession.value = { game_id: props.game.id, played_at: dateComposable.toISODateString(new Date()) } as GameSession
    allGameSessionPlayer.value.length = 0
    allSelectedPlayer.value.length = 0
  }

  function close () {
    model.value = false
    clear()
  }

  function onClickCancel () {
    close()
  }

  async function onClickOk () {
    await gameSessionStore.postGameSession(gameSession.value, allGameSessionPlayer.value)

    close()
  }

  watch(allSelectedPlayer, () => {
    allGameSessionPlayer.value = allGameSessionPlayer.value.filter(el => allSelectedPlayer.value.find(player => player.id === el.player_id))
    for (const player of allSelectedPlayer.value) {
      if (allGameSessionPlayer.value.some(el => el.player_id === player.id)) continue

      allGameSessionPlayer.value.push({ player_id: player.id } as GameSessionPlayer)
    }
  })

</script>

<template>
  <BaseDialog v-model="model" :title="$t('game_session.dialog.add.title')">
    <template #activator="activatorProps">
      <slot name="activator" v-bind="activatorProps" />
    </template>

    <v-form v-model="valid">
      <v-row>
        <v-col cols="12">
          <BaseGameListItem :model-value="game" />
        </v-col>

        <v-col cols="12">
          <v-text-field
            v-model="gameSession.played_at"
            :label="$t('game_session.dialog.add.played_at')"
            type="date"
          />

          <v-select
            v-model="allSelectedPlayer"
            chips
            item-title="display_name"
            item-value="id"
            :items="allPlayers"
            :label="$t('game_session.dialog.add.players')"
            multiple
            return-object
            :rules="[validatorComposable.required]"
          >

            <template #chip="{ props: chipProps, item }">
              <BasePlayerChip v-bind="chipProps" :model-value="item" />
            </template>

            <template #item="{ props: itemProps, item }">
              <BasePlayerListItem v-bind="itemProps" :model-value="item" />
            </template>
          </v-select>
        </v-col>
      </v-row>

      <v-list bg-color="background">
        <v-list-subheader class="text-uppercase">
          {{ $t('game_session.dialog.add.evaluation') }}
        </v-list-subheader>

        <BasePlayerListItem
          v-for="player in allGameSessionPlayer"
          :key="player.player_id"
          :model-value="allSelectedPlayer.find(el => el.id === player.player_id)!"
        >
          <template #append>
            <v-text-field
              v-if="game.score"
              v-model="player.score"
              class="mr-2"
              type="number"
              width="96"
            />

            <v-select
              v-model="player.placement"
              :items="allPlacement"
              width="96"
            >
              <template #selection="{ item }">
                <v-icon class="mr-2" :color="getIconColor(item)" :icon="getIcon(item)" />
                {{ item }}
              </template>

              <template #item="{ props: itemProps, item }">
                <v-list-item v-bind="itemProps">
                  <template #title>
                    <v-icon class="mr-2" :color="getIconColor(item)" :icon="getIcon(item)" />
                    {{ item }}
                  </template>
                </v-list-item>
              </template>
            </v-select>
          </template>
        </BasePlayerListItem>
      </v-list>
    </v-form>

    <template #actions>
      <v-btn @click="onClickCancel">
        {{ $t('base.dialog.cancel') }}
      </v-btn>

      <v-btn
        color="surface-variant"
        :disabled="!valid || loading"
        variant="flat"
        @click="onClickOk"
      >
        {{ $t('base.dialog.ok') }}
      </v-btn>
    </template>
  </BaseDialog>
</template>
