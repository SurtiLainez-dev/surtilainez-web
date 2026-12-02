<script setup lang="ts">
defineProps<{ title: string; subtitle?: string; columns: 3 | 4; id: string }>()
const rail = ref<HTMLElement>()
const anterior = ref(false)
const siguiente = ref(false)

function actualizar() {
  const nodo = rail.value
  if (!nodo) return
  anterior.value = nodo.scrollLeft > 2
  siguiente.value = nodo.scrollLeft + nodo.clientWidth < nodo.scrollWidth - 2
}

function mover(sentido: number) {
  const nodo = rail.value
  if (!nodo) return
  const ancho = nodo.firstElementChild?.getBoundingClientRect().width || nodo.clientWidth
  const distancia = ancho + parseFloat(getComputedStyle(nodo).columnGap || '0')
  nodo.scrollBy({
    left: sentido * distancia * Math.max(1, Math.floor(nodo.clientWidth / distancia + 0.1)),
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}

let observer: ResizeObserver | undefined
onMounted(() => {
  if (rail.value) {
    observer = new ResizeObserver(actualizar)
    observer.observe(rail.value)
    for (const item of rail.value.children) observer.observe(item)
  }
  actualizar()
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section :aria-labelledby="id" class="py-7 sm:py-11">
    <AppContainer>
      <div class="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
        <div>
          <h2 :id="id" class="text-2xl font-bold tracking-tight text-[var(--lainez-blue)] sm:text-4xl">{{ title }}</h2>
          <p v-if="subtitle" class="mt-2 text-sm text-gray-600 sm:text-base">{{ subtitle }}</p>
        </div>
        <div class="flex items-center gap-2">
          <slot name="action" />
          <button type="button" :aria-label="'Anterior en ' + title" :disabled="!anterior" class="grid size-11 place-items-center rounded-full border border-gray-200 bg-white text-[var(--lainez-blue)] enabled:hover:border-blue-600 disabled:opacity-40" @click="mover(-1)">
            <UIcon name="i-lucide-chevron-left" class="size-5" />
          </button>
          <button type="button" :aria-label="'Siguiente en ' + title" :disabled="!siguiente" class="grid size-11 place-items-center rounded-full border border-gray-200 bg-white text-[var(--lainez-blue)] enabled:hover:border-blue-600 disabled:opacity-40" @click="mover(1)">
            <UIcon name="i-lucide-chevron-right" class="size-5" />
          </button>
        </div>
      </div>
      <div ref="rail" :aria-labelledby="id" role="region" tabindex="0" class="shelf" :class="{ 'shelf-products': columns === 4 }" @scroll.passive="actualizar">
        <slot />
      </div>
    </AppContainer>
  </section>
</template>

<style scoped>
.shelf {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 86%;
  gap: 1rem;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scroll-snap-type: x mandatory;
  padding-bottom: .75rem;
  scrollbar-color: #a4adbf transparent;
}
.shelf-products { grid-auto-columns: 68%; }
.shelf :deep(> *) { scroll-snap-align: start; min-width: 0; }
@media (min-width: 640px) {
  .shelf, .shelf-products { grid-auto-columns: calc((100% - 1rem) / 2); }
}
@media (min-width: 1024px) {
  .shelf { grid-auto-columns: calc((100% - 2rem) / 3); }
}
@media (min-width: 1280px) {
  .shelf-products { grid-auto-columns: calc((100% - 3rem) / 4); }
}
</style>
