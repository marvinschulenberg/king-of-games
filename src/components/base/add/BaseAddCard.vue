<script setup lang="ts">
  defineProps({
    size: { type: [Number, String], default: 256 },
  })

</script>

<template>
  <v-card
    class="d-flex align-center justify-center "
    :height="size"
    rounded="lg"
  >

    <v-card-item>
      <v-icon icon="mdi-plus" size="x-large" />
    </v-card-item>
  </v-card>

</template>
