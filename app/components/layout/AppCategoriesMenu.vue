<script setup lang="ts">
import { useCategoriesStore } from '~/stores/categories'

const store = useCategoriesStore()
const abierto = ref(false)

const toggle = ()=>{
  abierto.value = !abierto.value
  if (abierto.value) store.cargar()
}

const cerrar = ()=>abierto.value = false
</script>

<template>
  <div class="relative">
    <button
        type="button"
        class="flex h-12 items-center gap-3 rounded-full bg-[#0B1324] px-7 font-semibold text-white transition hover:bg-[#17213a]"
        @click="toggle"
    >
      <UIcon name="i-lucide-menu" class="size-5" />
      Categorías
      <UIcon
          name="i-lucide-chevron-down"
          class="size-4 transition-transform duration-200"
          :class="{ 'rotate-180': abierto }"
      />
    </button>

    <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="-translate-y-2 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="-translate-y-2 opacity-0"
    >
      <div
          v-if="abierto"
          class="absolute left-0 top-[calc(100%+12px)] z-50 max-h-[65vh] w-[750px] max-w-[75vw] overflow-auto rounded-2xl border border-gray-200 bg-white p-7 shadow-2xl"
      >
        <div class="mb-6 flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">Nuestro catálogo</p>
            <h3 class="mt-1 text-2xl font-semibold text-gray-950">Compra por categoría</h3>
          </div>

          <NuxtLink
              to="/categorias"
              class="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-950"
              @click="cerrar"
          >
            Ver todas
            <UIcon name="i-lucide-arrow-right" class="size-4" />
          </NuxtLink>
        </div>

        <div v-if="store.loading" class="grid grid-cols-3 gap-8">
          <div v-for="i in 6" :key="i" class="space-y-3">
            <div class="h-5 w-32 animate-pulse rounded bg-gray-200" />
            <div class="h-3 w-24 animate-pulse rounded bg-gray-100" />
            <div class="h-3 w-28 animate-pulse rounded bg-gray-100" />
            <div class="h-3 w-20 animate-pulse rounded bg-gray-100" />
          </div>
        </div>

        <div v-else class="grid grid-cols-3 gap-x-10 gap-y-8">
          <div v-for="category in store.categories" :key="category.id">
            <NuxtLink
                :to="`/categorias/${category.codigo}`"
                class="group flex items-center gap-3 font-semibold text-gray-950"
                @click="cerrar"
            >
              <img
                  v-if="category.img"
                  :src="category.img"
                  :alt="category.nombre"
                  class="size-10 rounded-lg object-contain"
              >
              <span class="group-hover:text-blue-700">{{ category.nombre }}</span>
            </NuxtLink>

            <div v-if="category.subcategorias.length" class="mt-3 space-y-2" :class="{ 'pl-[52px]': category.img }">
              <NuxtLink
                  v-for="sub in category.subcategorias"
                  :key="sub.id"
                  :to="`/categorias/${category.codigo}/${sub.codigo}`"
                  class="block text-sm text-gray-500 transition hover:translate-x-1 hover:text-blue-700"
                  @click="cerrar"
              >
                {{ sub.nombre }}
              </NuxtLink>
            </div>

            <p v-else class="mt-2 text-xs text-gray-400" :class="{ 'pl-[52px]': category.img }">
              Ver productos
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
