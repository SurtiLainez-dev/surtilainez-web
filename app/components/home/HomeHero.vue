<script setup lang="ts">
import type { Banner, BannersResponse } from '~/types/banner'

const { data, pending, error } = await useFetch<BannersResponse>('/api/banners', { key: 'home-banners' })

const banners = computed<Banner[]>(() =>data.value?.data || [])
const active = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const banner = computed(() =>banners.value[active.value] || null)

const color = computed(() =>{
  if (!banner.value?.color) return '#1A237E'
  return banner.value.color.startsWith('#') ? banner.value.color : `#${banner.value.color}`
})

const siguiente = ()=>{
  if (banners.value.length <= 1) return
  active.value = (active.value + 1) % banners.value.length
}

const anterior = ()=>{
  if (banners.value.length <= 1) return
  active.value = active.value === 0 ? banners.value.length - 1 : active.value - 1
}

const detenerSlider = ()=>{
  if (!timer) return
  clearInterval(timer)
  timer = null
}

const iniciarSlider = ()=>{
  detenerSlider()
  if (banners.value.length <= 1) return
  timer = window.setInterval(siguiente, 7000)
}

const seleccionar = (index: number)=>{
  active.value = index
  iniciarSlider()
}

onMounted(()=>{
  iniciarSlider()

  watch(() =>banners.value.length, ()=>{
    if (active.value >= banners.value.length) active.value = 0
    iniciarSlider()
  })
})

onUnmounted(()=>{
  detenerSlider()
})
</script>

<template>
  <section class="relative w-full overflow-hidden">
    <!-- Cargando -->
    <div v-if="pending" class="relative min-h-[500px] overflow-hidden bg-gray-100 lg:min-h-[570px]">
      <AppContainer class="grid min-h-[500px] grid-cols-1 items-center lg:min-h-[570px] lg:grid-cols-2">
        <div class="max-w-[560px] animate-pulse">
          <div class="mb-5 h-4 w-40 rounded bg-gray-200" />
          <div class="h-14 w-full rounded bg-gray-200" />
          <div class="mt-3 h-14 w-4/5 rounded bg-gray-200" />
          <div class="mt-7 h-5 w-3/4 rounded bg-gray-200" />
          <div class="mt-3 h-5 w-1/2 rounded bg-gray-200" />
        </div>
      </AppContainer>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="flex min-h-[260px] items-center justify-center bg-gray-50 px-6">
      <div class="text-center">
        <UIcon name="i-lucide-image-off" class="mx-auto mb-3 size-7 text-gray-400" />
        <p class="text-sm text-gray-500">No fue posible cargar las promociones.</p>
      </div>
    </div>

    <!-- Banner -->
    <div
        v-else-if="banner"
        class="relative min-h-[500px] overflow-hidden lg:min-h-[570px]"
        :style="{ backgroundColor: color }"
    >
      <!-- Fondo decorativo -->
      <div class="pointer-events-none absolute inset-0 overflow-hidden">
        <div class="absolute -left-[180px] -top-[260px] size-[600px] rounded-full bg-white/[0.05]" />
        <div class="absolute -bottom-[400px] right-[8%] size-[720px] rounded-full bg-black/[0.06]" />
        <div class="absolute inset-0 bg-gradient-to-r from-black/[0.12] via-transparent to-black/[0.03]" />
      </div>

      <AppContainer class="relative z-10 grid min-h-[500px] grid-cols-1 lg:min-h-[570px] lg:grid-cols-[0.88fr_1.12fr]">
        <!-- Información -->
        <div class="relative z-10 flex items-center py-14 lg:py-16">
          <Transition
              mode="out-in"
              enter-active-class="transition duration-500 ease-out"
              enter-from-class="-translate-x-4 opacity-0"
              enter-to-class="translate-x-0 opacity-100"
              leave-active-class="transition duration-200"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
          >
            <div :key="banner.id" class="max-w-[600px] text-white">
              <p
                  v-if="banner.pre_titulo"
                  class="mb-4 text-[13px] font-semibold uppercase tracking-[0.22em] text-white/70"
              >
                {{ banner.pre_titulo }}
              </p>

              <h1
                  v-if="banner.detalle"
                  class="text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-[46px] lg:text-[56px] xl:text-[62px]"
              >
                {{ banner.detalle }}
              </h1>

              <p
                  v-if="banner.sub_title_1"
                  class="mt-6 max-w-[520px] text-base leading-7 text-white/85 lg:text-lg"
              >
                {{ banner.sub_title_1 }}
              </p>

              <p
                  v-if="banner.sub_title_2"
                  class="mt-2 max-w-[520px] text-sm leading-6 text-white/65"
              >
                {{ banner.sub_title_2 }}
              </p>

              <div v-if="Number(banner.btn) === 1 && banner.ruta" class="mt-8">
                <NuxtLink
                    :to="banner.ruta"
                    class="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-gray-950 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  {{ banner.btn_titulo || 'Conoce más' }}
                  <UIcon name="i-lucide-arrow-right" class="size-4" />
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </div>

        <!-- Imagen desktop -->
        <div class="relative hidden min-h-[570px] items-end justify-center lg:flex">
          <Transition
              mode="out-in"
              enter-active-class="transition duration-500 ease-out"
              enter-from-class="translate-x-8 opacity-0"
              enter-to-class="translate-x-0 opacity-100"
              leave-active-class="transition duration-200"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
          >
            <img
                v-if="banner.img"
                :key="banner.id"
                :src="banner.img"
                :alt="banner.pre_titulo || 'Surtidora Laínez'"
                class="absolute bottom-0 right-0 max-h-[535px] max-w-full object-contain object-bottom drop-shadow-2xl"
            >
          </Transition>
        </div>

        <!-- Imagen móvil -->
        <div v-if="banner.img" class="relative flex justify-center px-4 lg:hidden">
          <img
              :src="banner.img"
              :alt="banner.pre_titulo || 'Surtidora Laínez'"
              class="max-h-[280px] max-w-full object-contain object-bottom"
          >
        </div>
      </AppContainer>

      <!-- Flecha izquierda -->
      <button
          v-if="banners.length > 1"
          type="button"
          class="absolute left-4 top-1/2 z-30 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/10 text-white backdrop-blur-sm transition hover:bg-white hover:text-gray-950 xl:flex"
          aria-label="Banner anterior"
          @click="anterior"
      >
        <UIcon name="i-lucide-chevron-left" class="size-5" />
      </button>

      <!-- Flecha derecha -->
      <button
          v-if="banners.length > 1"
          type="button"
          class="absolute right-4 top-1/2 z-30 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/10 text-white backdrop-blur-sm transition hover:bg-white hover:text-gray-950 xl:flex"
          aria-label="Banner siguiente"
          @click="siguiente"
      >
        <UIcon name="i-lucide-chevron-right" class="size-5" />
      </button>

      <!-- Indicadores -->
      <div
          v-if="banners.length > 1"
          class="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2"
      >
        <button
            v-for="(item, index) in banners"
            :key="item.id"
            type="button"
            class="h-2 rounded-full transition-all duration-300"
            :class="active === index ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'"
            :aria-label="`Mostrar banner ${index + 1}`"
            @click="seleccionar(index)"
        />
      </div>
    </div>
  </section>
</template>
