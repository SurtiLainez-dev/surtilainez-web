<script setup lang="ts">
definePageMeta({ key: route => route.path })
const familia = String(useRoute().params.slug)
</script>

<template>
  <CatalogBrowser :familia="familia" />
</template>
