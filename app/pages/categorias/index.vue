<script setup lang="ts">
import type { CategoriesResponse } from '~/types/category'

useSeoMeta({ title: 'Categorías' })
const { data, status, refresh } = await useFetch<CategoriesResponse>('/api/categories', { key: 'catalogo-categorias' })
</script>

<template>
  <section class="min-h-[60vh] bg-[var(--lainez-background)] py-7 sm:py-12">
    <AppContainer>
      <NuxtLink to="/productos" class="text-sm font-semibold text-[var(--lainez-blue)] hover:underline">Ver todos los artículos →</NuxtLink>
      <h1 class="mt-3 text-3xl font-bold sm:text-5xl">Categorías</h1>

      <p v-if="status === 'pending'" class="mt-6 text-gray-600" role="status">Cargando categorías…</p>
      <div v-else-if="status === 'error'" class="mt-6 flex flex-wrap items-center gap-3" role="alert">
        <p>No pudimos cargar las categorías.</p><UButton label="Reintentar" @click="refresh()" />
      </div>
      <p v-else-if="!data?.data.length" class="mt-6 text-gray-600">Por ahora no hay categorías publicadas.</p>
      <div v-else class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <section v-for="categoria in data.data" :key="categoria.id" class="min-w-0 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
          <NuxtLink :to="'/categorias/' + categoria.codigo" class="flex min-h-11 items-center gap-3 font-bold text-[var(--lainez-blue)] hover:underline">
            <img v-if="categoria.img" :src="categoria.img" alt="" loading="lazy" class="size-12 shrink-0 object-contain">
            <h2 class="break-words">{{ categoria.nombre }}</h2>
          </NuxtLink>
          <ul v-if="categoria.subcategorias.length" class="mt-2 divide-y divide-gray-100">
            <li v-for="sub in categoria.subcategorias" :key="sub.id">
              <NuxtLink :to="'/categorias/' + categoria.codigo + '/' + sub.codigo" class="flex min-h-11 items-center break-words py-2 text-sm text-gray-700 hover:text-[var(--lainez-blue)] hover:underline">{{ sub.nombre }}</NuxtLink>
            </li>
          </ul>
        </section>
      </div>
    </AppContainer>
  </section>
</template>
