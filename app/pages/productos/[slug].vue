<script setup lang="ts">
const route = useRoute()
await navigateTo({ path: '/articulo/' + encodeURIComponent(String(route.params.slug)), query: route.query }, { redirectCode: 301 })
</script>

<template><div /></template>
