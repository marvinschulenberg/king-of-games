<script setup lang="ts">
  const model = defineModel<number>({ default: 0 })

</script>

<template>
  <v-btn
    class="text-display-medium"
    color="background"
    icon
    position="absolute"
    size="x-large"
    variant="flat"
  >

    {{ model }}
  </v-btn>
</template>

<style scoped>
  .v-btn {
    z-index: 1;
    outline: calc(var(--v-ranking-outline-width) / 2) solid var(--v-ranking-outline-color);
  }
</style>
