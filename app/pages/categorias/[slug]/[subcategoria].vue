<script setup lang="ts">
definePageMeta({ key: route => route.path })
const { slug, subcategoria } = useRoute().params
</script>

<template>
  <CatalogBrowser :familia="String(slug)" :subcategoria="String(subcategoria)" />
</template>
