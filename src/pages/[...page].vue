<script setup lang="ts">

  const router = useRouter()
</script>

<template>
  <v-container class="h-100">
    <v-card color="background" elevation="0">
      <v-card-title class="text-display-medium text-lg-display-large text-center">Page not found</v-card-title>

      <v-card-title class="text-center text-weight-black text-primary" style="font-size: 12rem;">404</v-card-title>

      <v-card-subtitle class="text-headline-medium text-lg-headline-large text-wrap text-center">The request Page could not be found.</v-card-subtitle>

      <v-card-actions>
        <v-btn
          prepend-icon="mdi-arrow-left"
          rounded
          size="x-large"
          @click="router.back()"
        >
          Go back
        </v-btn>

        <v-spacer />

        <v-btn
          color="surface-variant"
          prepend-icon="mdi-home"
          rounded
          size="x-large"
          to="/"
          variant="flat"
        >
          Homeback
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
