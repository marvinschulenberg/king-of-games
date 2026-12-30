<script setup lang="ts" generic="T extends IdAttribute">
  import type { IdAttribute } from '@/models'
  import { storeToRefs } from 'pinia'
  import { useAuthStore } from '@/stores/auth'

  const model = defineModel<Array<T>>({ default: () => [] })

  const authStore = useAuthStore()
  const { authenticated } = storeToRefs(authStore)
</script>

<template>

  <v-row class="ma-4">
    <v-col
      v-for="item in model"
      :key="item.id"
      cols="12"
      lg="2"
      md="4"
      sm="6"
    >
      <slot :item="item" name="item" />
    </v-col>

    <v-col
      v-if="authenticated"
      cols="12"
      lg="2"
      md="4"
      sm="6"
    >
      <slot name="add-item" />
    </v-col>
  </v-row>
</template>
