<script lang="ts" setup>
  import { storeToRefs } from 'pinia'
  import { useI18n } from 'vue-i18n'
  import { useDisplay } from 'vuetify'
  import { useAuthStore } from '@/stores/auth'

  const authStore = useAuthStore()
  const { authenticated } = storeToRefs(authStore)

  const { mobile } = useDisplay()
  const route = useRoute()
  const { t } = useI18n()

  const items = [
    {
      value: 'ranking',
      text: t('layout.ranking'),
      icon: 'mdi-crown-circle-outline',
      activeIcon: 'mdi-crown-circle',
    },
    {
      value: 'game',
      text: t('layout.game'),
      icon: 'mdi-gamepad-variant-outline',
      activeIcon: 'mdi-gamepad-variant',
    },
    {
      value: 'player',
      text: t('layout.player'),
      icon: 'mdi-account-group-outline',
      activeIcon: 'mdi-account-group',
    },
  ]
  function isActive (value: string) {
    return route.path.startsWith(`/${value}`)
  }
</script>

<template>
  <slot />

  <v-bottom-navigation
    bg-color="transparent"
    :height="80"
    mode="horizontal"
  >
    <v-row align="center" class="ma-2" gap="8">
      <v-col class="h-100">
        <v-sheet
          border
          class="h-100 d-flex"
          rounded="pill"
        >
          <VNavigationBtn
            v-for="item in items"
            :key="item.value"
            :active="isActive(item.value)"
            :active-icon="item.activeIcon"
            class="flex-1-1-0"
            :icon="item.icon"
            :stacked="mobile"
            :text="item.text"
            :to="`/${item.value}`"
          />
        </v-sheet>
      </v-col>

      <v-col
        class="h-100"
        cols="auto"
      >
        <v-sheet
          border
          rounded="pill"
        >
          <v-btn v-if="authenticated" icon="mdi-logout" size="x-large" @click="authStore.logout" />

          <LoginDialog v-else>
            <template #activator="{ props:activatorProps }">
              <v-btn icon="mdi-login" v-bind="activatorProps" size="x-large" /></template>
          </LoginDialog>

        </v-sheet>
      </v-col>
    </v-row>

  </v-bottom-navigation>
</template>
