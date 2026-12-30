<script setup lang="ts">
  import type { Game } from '@/models'
  import { storeToRefs } from 'pinia'
  import { useValidator } from '@/composables'
  import { useGameController } from '@/controller'
  import { useGameStore } from '@/stores/game'

  const model = defineModel<boolean>({ default: false })

  const gameStore = useGameStore()
  const { loading } = storeToRefs(gameStore)

  const gameController = useGameController()
  const validatorComposable = useValidator()

  const game = ref<Game>({} as Game)
  const valid = ref(false)

  function clear () {
    game.value = {} as Game
  }

  function close () {
    model.value = false
    clear()
  }

  function onClickCancel () {
    close()
  }

  async function onClickOk () {
    await gameStore.postGame(game.value)

    close()
  }
</script>

<template>
  <BaseDialog v-model="model" :title="$t('game.dialog.add.title')">

    <template #activator="activatorProps">
      <slot name="activator" v-bind="activatorProps" />
    </template>

    <v-form v-model="valid">
      <v-row>
        <v-col cols="12">
          <v-text-field
            v-model.trim="game.name"
            :hint="$t('game.dialog.add.name_hint')"
            :label="$t('game.dialog.add.name')"
            persistent-hint
            :rules="[validatorComposable.required, validatorComposable.whitespace, async (value) => validatorComposable.unique(gameController.getGameByName(value))]"
          />
        </v-col>

        <v-col cols="12">
          <v-text-field
            v-model="game.display_name"
            :label="$t('game.dialog.add.display_name')"
            :rules="[validatorComposable.required]"
          />
        </v-col>

        <v-col cols="12">
          <v-textarea
            v-model="game.description"
            :label="$t('game.dialog.add.description')"
          />
        </v-col>

        <v-col cols="12">
          <v-checkbox
            v-model="game.score"
            :hint="$t('game.dialog.add.score_hint')"
            :label="$t('game.dialog.add.score')"
            persistent-hint
          />
        </v-col>
      </v-row>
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
