<script setup lang="ts">
  import type { Player } from '@/models'
  import { storeToRefs } from 'pinia'
  import { useColor, useValidator } from '@/composables'
  import { usePlayerController } from '@/controller'
  import { usePlayerStore } from '@/stores/player'

  const model = defineModel<boolean>({ default: false })

  const playerStore = usePlayerStore()
  const { loading } = storeToRefs(playerStore)

  const playerController = usePlayerController()

  const color = useColor()
  const validatorComposable = useValidator()

  const player = ref<Player>({ color: color.random() } as Player)
  const valid = ref(false)

  function clear () {
    player.value = { color: color.random() } as Player
  }

  function close () {
    model.value = false
    clear()
  }

  function onClickCancel () {
    close()
  }

  async function onClickOk () {
    await playerStore.postPlayer(player.value)

    close()
  }
</script>

<template>
  <BaseDialog v-model="model" :title="$t('player.dialog.add.title')">

    <template #activator="activatorProps">
      <slot name="activator" v-bind="activatorProps" />
    </template>

    <v-form v-model="valid">
      <v-row>
        <v-col cols="12">
          <v-text-field
            v-model.trim="player.name"
            :hint="$t('player.dialog.add.name_hint')"
            :label="$t('player.dialog.add.name')"
            persistent-hint
            :rules="[validatorComposable.required, validatorComposable.whitespace, async (value) => validatorComposable.unique(playerController.getPlayerByName(value))]"
          />
        </v-col>

        <v-col cols="12">
          <v-text-field
            v-model="player.display_name"
            :label="$t('game.dialog.add.display_name')"
            :rules="[validatorComposable.required]"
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
