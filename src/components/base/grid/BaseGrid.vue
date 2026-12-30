<script setup lang="ts" generic="T extends IdAttribute">
  import type { IdAttribute } from '@/models'
  import type { PropType } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useAuthStore } from '@/stores/auth'

  const model = defineModel<Array<T>>({ default: () => [] })

  defineProps({
    mode: { type: String as PropType<'grid' | 'list'>, default: 'grid' },
  })

  const authStore = useAuthStore()
  const { authenticated } = storeToRefs(authStore)
</script>

<template>
  <v-row class="ma-4">
    <v-slide-x-transition group>
      <v-col
        v-for="item in model"
        :key="item.id"
        :cols="12"
        :lg="mode === 'grid' ? 2 : 12"
        :md="mode === 'grid' ? 4 : 12"
        :sm="mode === 'grid' ? 6 : 12"
      >
        <slot :item="item" name="item" />
      </v-col>

      <v-col
        v-if="authenticated"
        :key="-1"
        :cols="12"
        :lg="mode === 'grid' ? 2 : 12"
        :md="mode === 'grid' ? 4 : 12"
        :sm="mode === 'grid' ? 6 : 12"
      >
        <slot name="add-item" />
      </v-col>
    </v-slide-x-transition>
  </v-row>
</template>
