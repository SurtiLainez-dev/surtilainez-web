<script setup lang="ts">
import type { DetalleBlog } from '~/types/blog'

const props = defineProps<{ publicacion: DetalleBlog }>()
const config = useRuntimeConfig()
const fotos = computed(() => props.publicacion.recursos.filter(item => item.tipo === 'foto'))
const descargas = computed(() => props.publicacion.recursos.filter(item => item.tipo === 'pdf'))
const galeria = ref<HTMLDialogElement>()
const indice = ref(0)
const foto = computed(() => fotos.value[indice.value])
const coordenadas = computed(() => {
  const pin = props.publicacion.ubicacion
  return pin ? pin.latitud + ',' + pin.longitud : ''
})
const mapa = computed(() => 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query: coordenadas.value }))
const marcoMapa = computed(() => {
  const key = config.public.googleMapsEmbedKey
  return key ? 'https://www.google.com/maps/embed/v1/place?' + new URLSearchParams({ key, q: coordenadas.value, zoom: '16' }) : ''
})

function abrirFoto(posicion: number) {
  indice.value = posicion
  galeria.value?.showModal()
}
function moverFoto(pasos: number) {
  indice.value = (indice.value + pasos + fotos.value.length) % fotos.value.length
}
</script>

<template>
  <div class="space-y-6">
    <section v-if="fotos.length" class="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8" aria-labelledby="galeria-blog">
      <h2 id="galeria-blog" class="mb-4 text-xl font-bold">Galería de fotos</h2>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <button v-for="(item, posicion) in fotos" :key="item.id" type="button" :aria-label="item.titulo || 'Abrir foto ' + (posicion + 1)" class="group min-w-0 overflow-hidden rounded-xl border border-gray-200 text-left" @click="abrirFoto(posicion)">
          <img :src="item.url" :alt="item.titulo" loading="lazy" class="aspect-[4/3] w-full object-cover group-hover:brightness-90">
          <span v-if="item.titulo" class="block break-words px-2 py-2 text-sm">{{ item.titulo }}</span>
        </button>
      </div>
      <dialog ref="galeria" aria-label="Galería de la publicación" class="fixed inset-0 m-auto max-h-[90dvh] w-[min(94vw,950px)] rounded-2xl bg-gray-950 p-3 text-white backdrop:bg-black/75" @keydown.left.prevent="moverFoto(-1)" @keydown.right.prevent="moverFoto(1)">
        <div class="mb-2 flex items-center justify-between gap-2">
          <p class="text-sm" aria-live="polite">Foto {{ indice + 1 }} de {{ fotos.length }}</p>
          <UButton type="button" icon="i-lucide-x" aria-label="Cerrar galería" @click="galeria?.close()" />
        </div>
        <img v-if="foto" :src="foto.url" :alt="foto.titulo || 'Foto ' + (indice + 1)" class="h-[min(60dvh,620px)] w-full object-contain">
        <p v-if="foto?.titulo" class="px-2 py-2 text-center">{{ foto.titulo }}</p>
        <div v-if="fotos.length > 1" class="flex justify-center gap-3 pt-2">
          <UButton type="button" icon="i-lucide-chevron-left" label="Anterior" @click="moverFoto(-1)" />
          <UButton type="button" trailing-icon="i-lucide-chevron-right" label="Siguiente" @click="moverFoto(1)" />
        </div>
      </dialog>
    </section>

    <section v-if="descargas.length" class="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8" aria-labelledby="descargas-blog">
      <h2 id="descargas-blog" class="mb-3 text-xl font-bold">Descargas</h2>
      <a v-for="item in descargas" :key="item.id" :href="item.url" class="flex min-h-12 items-center gap-3 border-b border-gray-100 py-3 text-[var(--lainez-blue)] hover:underline">
        <UIcon name="i-lucide-file-text" class="size-5 shrink-0" />
        <span class="min-w-0 flex-1 break-words">{{ item.titulo || item.nombre }}</span>
        <span class="shrink-0 text-xs text-gray-600">PDF · {{ Math.max(1, Math.ceil(item.bytes / 1024)) }} KB</span>
        <UIcon name="i-lucide-download" class="size-5 shrink-0" />
      </a>
    </section>

    <section v-if="publicacion.ubicacion" class="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8" aria-labelledby="mapa-blog">
      <h2 id="mapa-blog" class="text-xl font-bold">{{ publicacion.ubicacion.nombre || 'Ubicación' }}</h2>
      <iframe v-if="marcoMapa" :src="marcoMapa" title="Ubicación de la publicación en Google Maps" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen class="mt-4 h-72 min-w-[200px] w-full rounded-xl border border-gray-200" />
      <UButton :to="mapa" external target="_blank" rel="noopener noreferrer" icon="i-lucide-map-pin" label="Abrir pin en Google Maps" variant="outline" class="mt-4" />
    </section>

    <section v-if="publicacion.productos.length" class="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8" aria-labelledby="relacionados-blog">
      <h2 id="relacionados-blog" class="mb-4 text-xl font-bold">Artículos relacionados</h2>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <NuxtLink v-for="item in publicacion.productos" :key="item.slug" :to="'/articulo/' + encodeURIComponent(item.slug)" class="flex min-w-0 flex-col rounded-xl border border-gray-200 p-3 text-[var(--lainez-blue)] hover:underline">
          <img v-if="item.imagen" :src="item.imagen" alt="" loading="lazy" class="aspect-square w-full object-contain">
          <span class="mt-auto break-words pt-2 text-sm font-semibold">{{ item.nombre }}</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
