<script setup lang="ts">
  const model = defineModel<boolean>({ default: false })

  defineProps({
    title: { type: String, default: undefined },
  })
</script>

<template>
  <v-dialog
    v-model="model"
    activator="parent"
    fullscreen
    persistent
    transition="dialog-bottom-transition"
  >
    <template #activator="activatorProps">
      <slot name="activator" v-bind="activatorProps" />
    </template>

    <v-card color="background">
      <v-card-title v-if="title" class="text-display-large">{{ title }}</v-card-title>

      <v-card-item>
        <slot />
      </v-card-item>

      <v-card-actions class="mt-auto">
        <slot name="actions" />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
