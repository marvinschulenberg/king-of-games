<script setup lang="ts">

  defineProps({
    title: { type: String, required: true },
    subtitle: { type: String, default: undefined },
  })
</script>

<template>
  <v-card class="pa-4" height="256" rounded="lg">
    <v-card-item v-if="$slots.top" class="d-flex justify-center">
      <slot name="top" />
    </v-card-item>

    <v-card-item class="d-flex justify-center">
      <v-avatar-group
        border="md surface opacity-100"
        :limit="3"
      >
        <slot name="avatar" />
      </v-avatar-group>
    </v-card-item>

    <v-card-title class="text-center">
      {{ title }}
    </v-card-title>

    <v-card-subtitle class="text-center">
      {{ subtitle }}
    </v-card-subtitle>
  </v-card>
</template>
