<script setup lang="ts">
import type { ArticuloWeb } from '~/types/portada'

definePageMeta({ key: route => route.path })
const route = useRoute()
const slug = String(route.params.slug)
const regreso = computed(() => {
  const origen = route.query.catalogo
  return typeof origen === 'string' && /^\/(productos|categorias\/\d+(\/\d+)?)(\?|$)/.test(origen)
    ? origen : '/productos'
})
const { data, error } = await useFetch<{ data: ArticuloWeb }>('/api/catalog/' + encodeURIComponent(slug))
if (error.value || !data.value?.data) {
  const statusCode = error.value?.statusCode ?? 404
  throw createError({ statusCode, statusMessage: statusCode === 404 ? 'Artículo no encontrado' : 'El catálogo no está disponible', fatal: true })
}
const articulo = computed(() => data.value?.data)
const moneda = new Intl.NumberFormat('es-HN', { style: 'currency', currency: 'HNL' })
useSeoMeta({ title: () => articulo.value?.nombre, description: () => articulo.value?.descripcion || undefined })
</script>

<template>
  <section v-if="articulo" class="bg-[var(--lainez-background)] py-8 sm:py-14">
    <AppContainer>
      <NuxtLink :to="regreso" class="text-sm font-semibold text-[var(--lainez-blue)] hover:underline">← Volver al catálogo</NuxtLink>
      <div class="mt-5 grid items-center gap-6 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 md:grid-cols-2">
        <div class="grid min-h-40 place-items-center">
          <img v-if="articulo.imagen" :src="articulo.imagen" :alt="articulo.nombre" class="max-h-[480px] w-full object-contain">
          <UIcon v-else name="i-lucide-package" class="size-20 text-gray-300" />
        </div>
        <div class="min-w-0 space-y-4">
          <p v-if="articulo.marca" class="text-sm font-semibold text-[var(--lainez-blue)]">{{ articulo.marca }}</p>
          <h1 class="break-words text-3xl font-bold">{{ articulo.nombre }}</h1>
          <p v-if="articulo.descripcion" class="break-words text-gray-600">{{ articulo.descripcion }}</p>
          <p v-if="articulo.modelo" class="text-sm text-gray-600">Modelo {{ articulo.modelo }}</p>
          <div v-if="articulo.precio">
            <p class="text-2xl font-bold text-orange-800">{{ moneda.format(articulo.precio) }}</p>
            <p v-if="articulo.precio_anterior" class="text-sm text-gray-600 line-through">{{ moneda.format(articulo.precio_anterior) }}</p>
          </div>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
