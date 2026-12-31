<script setup lang="ts">

  const model = defineModel<string | undefined>({ default: undefined })
</script>

<template>
  <v-text-field
    v-model="model"
    append-inner-icon="mdi-magnify"
    hide-details
    :placeholder="$t('base.search_input.placeholder')"
  >
    <template #append>
      <slot name="append" />
    </template>
  </v-text-field>
</template>
