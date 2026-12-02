<script setup lang="ts">
import type { ArticuloWeb } from '~/types/portada'

const props = defineProps<{ articulo: ArticuloWeb; lista?: boolean; catalogo?: string }>()
const moneda = new Intl.NumberFormat('es-HN', { style: 'currency', currency: 'HNL' })
const descuento = computed(() => {
  const { precio, precio_anterior } = props.articulo
  return precio && precio_anterior ? Math.round((1 - precio / precio_anterior) * 100) : 0
})
</script>

<template>
  <NuxtLink :to="{ path: '/articulo/' + encodeURIComponent(articulo.slug), query: catalogo ? { catalogo } : undefined }" class="group flex h-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 focus-visible:ring-2 focus-visible:ring-blue-600 sm:p-4" :class="lista ? 'items-center gap-3 sm:gap-6' : 'flex-col'">
    <div class="relative grid aspect-square place-items-center bg-white" :class="lista ? 'w-24 shrink-0 sm:w-40' : ''">
      <img v-if="articulo.imagen" :src="articulo.imagen" :alt="articulo.nombre" loading="lazy" class="size-full object-contain p-3">
      <UIcon v-else name="i-lucide-package" class="size-14 text-gray-300" />
      <span v-if="descuento > 0" class="absolute left-0 top-0 rounded-md bg-orange-50 px-2 py-1 text-xs font-bold text-orange-800">−{{ descuento }}%</span>
    </div>
    <div class="flex min-w-0 flex-1 flex-col" :class="lista ? 'sm:flex-row sm:items-center sm:gap-4' : 'pt-3'">
      <div class="min-w-0 flex-1">
        <p v-if="articulo.marca" class="text-xs font-medium text-gray-600">{{ articulo.marca }}</p>
        <h3 class="mb-2 mt-1 break-words text-sm font-semibold leading-snug text-[var(--lainez-navy)] sm:text-base">{{ articulo.nombre }}</h3>
        <p v-if="lista && articulo.descripcion" class="line-clamp-2 break-words text-sm text-gray-600">{{ articulo.descripcion }}</p>
      </div>
      <div :class="lista ? 'mt-2 sm:mt-0' : 'mt-auto'">
        <p v-if="articulo.precio" class="break-words font-bold text-orange-800 sm:text-xl">{{ moneda.format(articulo.precio) }}</p>
        <p v-if="articulo.precio_anterior" class="text-sm text-gray-600 line-through">{{ moneda.format(articulo.precio_anterior) }}</p>
        <span class="mt-2 flex min-h-11 items-center justify-center gap-1 rounded-lg bg-[var(--lainez-blue)] px-2 text-xs font-semibold text-white group-hover:bg-[var(--lainez-navy)] sm:gap-2 sm:text-sm">
          Ver artículo <UIcon name="i-lucide-arrow-right" class="size-4 shrink-0" />
        </span>
      </div>
    </div>
  </NuxtLink>
</template>
