<script setup lang="ts">
import type { PublicacionesPagina } from '~/types/portada'

useSeoMeta({ title: 'Inspírate con Laínez', description: 'Consejos, novedades y publicaciones de Surtidora Laínez.' })
const route = useRoute()
const page = computed(() => Math.max(1, Number.parseInt(String(route.query.page || 1)) || 1))
const { data, status, refresh } = await useFetch<PublicacionesPagina>('/api/publicaciones', { query: { page, per_page: 12 } })
</script>

<template>
  <section class="min-h-[65vh] bg-[var(--lainez-background)] py-9 sm:py-14">
    <AppContainer>
      <NuxtLink to="/" class="text-sm font-medium text-[var(--lainez-blue)] hover:underline">← Inicio</NuxtLink>
      <h1 class="mt-4 text-3xl font-bold tracking-tight text-[var(--lainez-blue)] sm:text-5xl">Inspírate con Laínez</h1>
      <p class="mt-2 text-gray-600">Consejos, novedades y publicaciones para tu hogar.</p>

      <div v-if="status === 'pending'" class="mt-8 text-gray-600" role="status">Cargando publicaciones…</div>
      <div v-else-if="status === 'error'" class="mt-8 space-y-3" role="alert">
        <p>No pudimos cargar las publicaciones.</p>
        <UButton label="Reintentar" @click="refresh()" />
      </div>
      <p v-else-if="!data?.data.length" class="mt-8 text-gray-600">No hay publicaciones en esta página.</p>
      <div v-else class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <BlogCard v-for="publicacion in data.data" :key="publicacion.slug" :publicacion="publicacion" />
      </div>

      <nav v-if="data && (page > 1 || data.last_page > 1)" aria-label="Páginas del blog" class="mt-8 flex flex-wrap items-center gap-3">
        <UButton v-if="page > 1" to="/blog" variant="outline" label="Primera página" />
        <UButton v-if="page > 1" :to="{ query: { page: page - 1 } }" variant="outline" label="Anterior" />
        <span class="text-sm text-gray-600">Página {{ page }} de {{ data.last_page }}</span>
        <UButton v-if="page < data.last_page" :to="{ query: { page: page + 1 } }" variant="outline" label="Siguiente" />
      </nav>
    </AppContainer>
  </section>
</template>
