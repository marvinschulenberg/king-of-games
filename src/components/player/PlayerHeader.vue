<script setup lang="ts">
  import type { Player } from '@/models'
  import { storeToRefs } from 'pinia'
  import { useDisplay } from 'vuetify'
  import { useAuthStore } from '@/stores/auth'
  import { usePlayerStore } from '@/stores/player'
  import { usePlayerStatsStore } from '@/stores/player-stats'

  const model = defineModel<Player>({ required: true })

  const authStore = useAuthStore()
  const { authenticated } = storeToRefs(authStore)

  const playerStore = usePlayerStore()

  const playerStatsStore = usePlayerStatsStore()
  const { kingOfGames } = storeToRefs(playerStatsStore)

  const playerStats = computed(() => playerStatsStore.findByPlayerId(model.value.id))

  const displayName = ref(model.value.display_name)
  const edit = ref(false)

  const { mobile } = useDisplay()

  async function onClickSave () {
    const temp: Player = {
      ...model.value,
      display_name: displayName.value,
    }

    await playerStore.putPlayer(temp)

    edit.value = false
  }

  function onClickDiscard () {
    displayName.value = model.value.display_name
    edit.value = false
  }

  async function onUpdateImage (image: File | undefined) {
    if (!image) return

    await playerStore.postPlayerImage(model.value, image)
  }
</script>

<template>
  <v-card class="mb-4" color="background" elevation="0">
    <v-row align="center" class="h-100" no-gutters>
      <v-col cols="12" lg="auto">
        <v-card-item>
          <div class="d-flex justify-center position-relative">
            <BasePlayerAvatar class="text-display-medium text-lg-display-large" :model-value="model" :size="mobile ? 128 : 256" />

            <BaseImageButton v-if="authenticated" @update:model-value="onUpdateImage" />
          </div>
        </v-card-item>
      </v-col>

      <v-col>
        <v-card-item>
          <v-card-subtitle>
            <template v-if="kingOfGames?.player_id === model.id">
              <v-icon class="mr-2" color="amber" icon="mdi-crown" />
              <span>{{ $t('base.player.king_of_games') }}</span>
            </template>
          </v-card-subtitle>

          <v-text-field
            v-model="displayName"
            class="text-display-medium text-lg-display-large"
            density="compact"
            hide-details
            :readonly="!edit"
            :variant="edit ? 'solo' : 'plain'"
            @keyup.enter="onClickSave"
            @keyup.esc="onClickDiscard"
          >
            <template #append>
              <template v-if="edit">
                <v-btn color="surface-variant" icon="mdi-check" @click="onClickSave" />
                <v-btn icon="mdi-close" variant="text" @click="onClickDiscard" />
              </template>

              <v-btn v-else-if="authenticated" icon="mdi-pencil" @click="edit = true" />
            </template>
          </v-text-field>

          <v-card-subtitle v-if="playerStats">
            <span v-if="playerStats.games_played" class="mr-2">{{ $t('base.player.games_played', playerStats.games_played) }}</span>
            <span v-if="playerStats.games_won" class="mr-2">{{ $t('base.player.games_won', playerStats.games_won) }}</span>
            <span v-if="playerStats.winrate" class="mr-2">{{ $t('base.player.winrate', playerStats.winrate * 100) }}</span>
            <span v-if="playerStats.avg_placement" class="mr-2">{{ $t('base.player.placement', playerStats.avg_placement) }}</span>
          </v-card-subtitle>
        </v-card-item>
      </v-col>
    </v-row>
  </v-card>
</template>

<style scoped>
    :deep(.v-field) {
        font-size: unset;
    }

    :deep(.v-card-item__content) {
        width: 100%;
    }
</style>
