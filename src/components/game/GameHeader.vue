<script setup lang="ts">
  import type { Game } from '@/models'
  import { storeToRefs } from 'pinia'
  import { useDisplay } from 'vuetify'
  import { useDuration } from '@/composables'
  import { useAuthStore } from '@/stores/auth'
  import { useGameStore } from '@/stores/game'
  import { useGameStatsStore } from '@/stores/game-stats'

  const model = defineModel<Game>({ required: true })

  const authStore = useAuthStore()
  const { authenticated } = storeToRefs(authStore)

  const gameStore = useGameStore()
  const gameStatsStore = useGameStatsStore()

  const durationComposable = useDuration()

  const gameStats = computed(() => gameStatsStore.findByGameId(model.value.id))

  const displayName = ref(model.value.display_name)
  const edit = ref(false)

  const { mobile } = useDisplay()

  async function onClickSave () {
    const temp: Game = {
      ...model.value,
      display_name: displayName.value,
    }

    await gameStore.putGame(temp)

    edit.value = false
  }

  function onClickDiscard () {
    displayName.value = model.value.display_name
    edit.value = false
  }

  async function onUpdateImage (image: File | undefined) {
    if (!image) return

    await gameStore.postGameImage(model.value, image)
  }

</script>

<template>
  <div>
    <v-app-bar
      elevation="0"
      :height="mobile ? 128 : 256"
      scroll-behavior="hide"
    >
      <template #image>
        <BaseGameImage :model-value="model" />

        <BaseImageButton v-if="authenticated" style="margin: 0.625rem 1rem;" @update:model-value="onUpdateImage" />
      </template>
    </v-app-bar>

    <v-card
      class="mb-4"
      color="background"
      elevation="0"
    >

      <v-row align="center" class="h-100" no-gutters>
        <v-col>
          <v-card-item>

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

            <v-card-subtitle v-if="gameStats">
              <span v-if="gameStats.games_played" class="mr-2">{{ $t('base.game.games_played', gameStats.games_played) }}</span>
              <span v-if="gameStats.latest_played_at" class="mr-2">{{ durationComposable.format(gameStats.latest_played_at) }}</span>
            </v-card-subtitle>
          </v-card-item>

        </v-col>

        <v-col v-if="authenticated" :cols="mobile ? 12 : 'auto'">
          <v-card-item class="justify-end">
            <GameSessionDialogAdd :game="model">
              <template #activator="{ props: activatorProps }">
                <v-btn
                  v-bind="activatorProps"
                  color="surface-variant"
                  icon="mdi-plus"
                  size="large"
                  variant="flat"
                />
              </template>
            </GameSessionDialogAdd>
          </v-card-item>
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>

<style scoped>

    :deep(.v-field) {
        font-size: unset;
    }

    :deep( .v-field__input) {
        color: inherit;
    }

    :deep(.v-card-item__content) {
        width: 100%;
    }
</style>
