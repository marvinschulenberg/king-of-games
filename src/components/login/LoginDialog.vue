<script setup lang="ts">
  import { storeToRefs } from 'pinia'
  import { useValidator } from '@/composables'
  import { useAuthStore } from '@/stores/auth'

  const model = defineModel<boolean>({ default: false })

  const authStore = useAuthStore()
  const { loading } = storeToRefs(authStore)

  const validatorComposable = useValidator()

  const email = ref<string>()
  const password = ref<string>()
  const showPassword = ref(false)
  const valid = ref(false)

  function close () {
    model.value = false
    clear()
  }

  function clear () {
    email.value = undefined
    password.value = undefined
  }

  function onClickClose () {
    close()
  }

  async function onClickLogin () {
    if (!valid.value || !email.value || !password.value) return

    await authStore.login(email.value, password.value)

    close()
  }

</script>

<template>
  <BaseDialog v-model="model" :title="$t('login.dialog.title')">

    <template #activator="activatorProps">
      <slot name="activator" v-bind="activatorProps" />
    </template>

    <v-form v-model="valid" @keyup.enter="onClickLogin">
      <v-row>
        <v-col cols="12">
          <v-text-field
            v-model.trim="email"
            :label="$t('login.dialog.email')"
            :rules="[validatorComposable.required, validatorComposable.email]"
          />
        </v-col>

        <v-col cols="12">
          <v-text-field
            v-model.trim="password"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            :label="$t('login.dialog.password')"
            :rules="[validatorComposable.required]"
            :type="showPassword ? 'text' : 'password'"
            @click:append-inner="showPassword = !showPassword"
          />
        </v-col>
      </v-row>
    </v-form>

    <template #actions>
      <v-btn @click="onClickClose">
        {{ $t('base.dialog.close') }}
      </v-btn>

      <v-btn
        color="surface-variant"
        :disabled="!valid || loading"
        variant="flat"
        @click="onClickLogin"
      >
        {{ $t('base.dialog.login') }}
      </v-btn>
    </template>
  </BaseDialog>
</template>
