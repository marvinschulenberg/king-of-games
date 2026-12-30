<script setup lang="ts">

  const model = defineModel<string | undefined>({ default: undefined })
</script>

<template>
  <v-text-field
    v-model="model"
    append-inner-icon="mdi-magnify"
    :placeholder="$t('base.search_input.placeholder')"
    rounded="lg"
  >
    <template #append>
      <slot name="append" />
    </template>
  </v-text-field>
</template>
