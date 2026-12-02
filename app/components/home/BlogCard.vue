<script setup lang="ts">
import { tipoPublicacion, type PublicacionWeb } from '~/types/portada'
defineProps<{ publicacion: PublicacionWeb }>()
</script>

<template>
  <NuxtLink :to="'/blog/' + encodeURIComponent(publicacion.slug)" class="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white focus-visible:ring-2 focus-visible:ring-blue-600">
    <div class="relative grid aspect-[4/3] place-items-center overflow-hidden bg-gradient-to-br from-[var(--lainez-blue)] to-[var(--lainez-navy)]">
      <img v-if="publicacion.imagen_portada" :src="publicacion.imagen_portada" alt="" loading="lazy" class="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105">
      <UIcon v-else name="i-lucide-book-open" class="size-16 text-white/70" />
      <span class="absolute left-4 top-4 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-[var(--lainez-blue)]">{{ tipoPublicacion[publicacion.tipo] }}</span>
    </div>
    <div class="flex flex-1 flex-col gap-2 p-4 sm:p-5">
      <h3 class="break-words text-lg font-semibold leading-snug text-[var(--lainez-navy)] sm:text-xl">{{ publicacion.titulo }}</h3>
      <p v-if="publicacion.resumen" class="line-clamp-2 break-words text-sm text-gray-600">{{ publicacion.resumen }}</p>
      <span class="mt-auto pt-3 text-sm font-semibold text-[var(--lainez-blue)] group-hover:underline">Leer publicación →</span>
    </div>
  </NuxtLink>
</template>
