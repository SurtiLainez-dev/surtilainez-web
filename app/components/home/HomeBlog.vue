<script setup lang="ts">
import type { PublicacionesPagina } from '~/types/portada'
const { data, status } = useFetch<PublicacionesPagina>('/api/publicaciones', { key: 'portada-blog', query: { per_page: 9 } })
</script>

<template>
  <HomeShelf v-if="data?.data.length" id="inspirate-con-lainez" title="Inspírate con Laínez" subtitle="Publicaciones recientes, consejos y novedades para tu hogar" :columns="3">
    <template #action>
      <NuxtLink to="/blog" class="mr-2 text-sm font-semibold text-[var(--lainez-blue)] hover:underline">Ver todas</NuxtLink>
    </template>
    <BlogCard v-for="publicacion in data.data" :key="publicacion.slug" :publicacion="publicacion" />
  </HomeShelf>
  <AppContainer v-else-if="status !== 'pending'" class="py-8">
    <NuxtLink to="/blog" class="font-semibold text-[var(--lainez-blue)] hover:underline">Inspírate con Laínez →</NuxtLink>
  </AppContainer>
</template>
