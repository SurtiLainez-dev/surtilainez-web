<script setup lang="ts">
import type { ArticuloWeb } from '~/types/portada'
const { data, status } = useFetch<{ data: ArticuloWeb[] }>('/api/top20', { key: 'portada-top20' })
</script>

<template>
  <HomeShelf v-if="data?.data.length" id="lo-mas-vendido" title="Lo más vendido" subtitle="Artículos destacados de Surtidora Laínez" :columns="4">
    <ProductCard v-for="articulo in data.data" :key="articulo.slug" :articulo="articulo" />
  </HomeShelf>
  <AppContainer v-else-if="status === 'error'" class="py-8 text-sm text-gray-600">
    No pudimos cargar los artículos destacados.
  </AppContainer>
</template>
