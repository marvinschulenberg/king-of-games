<script setup lang="ts">
  defineProps({
    text: { type: String, default: undefined },
  })

</script>

<template>
  <v-card-title class="text-label-large text-medium-emphasis text-center text-uppercase">
    {{ text }}
  </v-card-title>
</template>
