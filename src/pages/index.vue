<script lang="ts" setup>
  const router = useRouter()

  onMounted(() => {
    router.replace('/ranking')
  })
</script>

<template>
  <MainLayout />
</template>
