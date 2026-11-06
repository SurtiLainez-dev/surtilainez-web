<script setup lang="ts">
withDefaults(defineProps<{
  width?: string
}>(), {
  width: '190px'
})
</script>

<template>
  <NuxtLink to="/" class="inline-flex shrink-0 items-center">
    <img src="/images/brand/logo-lainez.svg" alt="Surtidora Laínez" :style="{ width }" class="h-auto">
  </NuxtLink>
</template>
