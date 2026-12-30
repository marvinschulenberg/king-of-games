<script setup lang="ts">

  const model = defineModel<File | undefined>({ default: undefined })

  const input = useTemplateRef('fileInput')

  function openFileExplorer () {
    if (!input.value) return

    input.value.click()
  }

  function handleFileChange (event: Event) {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]

    model.value = file
    input.value = ''
  }

</script>

<template>
  <v-btn
    color="surface-variant"
    icon
    location="top end"
    position="absolute"
    variant="flat"
    @click="openFileExplorer"
  >
    <v-icon icon="mdi-camera" />

    <input
      ref="fileInput"
      accept="image/*"
      hidden
      type="file"
      @change="handleFileChange"
    >
  </v-btn>

</template>

<style scoped>
  .v-btn {
    z-index: 1
  }
</style>
