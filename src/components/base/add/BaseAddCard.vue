<script setup lang="ts">
  defineProps({
    stacked: { type: Boolean, default: true },
  })

</script>

<template>
  <v-card
    class="d-flex align-center justify-center "
    :height="stacked ? 256 : 128"
    rounded="lg"
  >

    <v-card-item>
      <v-icon icon="mdi-plus" size="x-large" />
    </v-card-item>
  </v-card>

</template>
