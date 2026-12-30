<script setup lang="ts">
  defineProps({
    size: { type: [Number, String], default: 256 },
    stacked: { type: Boolean, default: true },
  })

</script>

<template>
  <v-card
    class="d-flex align-center justify-center "
    :height="stacked ? size : Number(size) / 2"
    rounded="lg"
  >

    <v-card-item>
      <v-icon icon="mdi-plus" size="x-large" />
    </v-card-item>
  </v-card>

</template>
