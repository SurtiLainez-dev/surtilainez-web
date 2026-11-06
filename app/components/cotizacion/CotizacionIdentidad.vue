<script setup lang="ts">
const props = withDefaults(
    defineProps<{
      loading?: boolean
      error?: string | null
    }>(),
    {
      loading: false,
      error: null
    }
)

const emit = defineEmits<{
  (e: 'continuar', identidad: string): void
  (e: 'volver'): void
}>()

const identidad = ref('')

const identidadLimpia = computed(() => {
  return identidad.value.replace(/\D/g, '')
})

const puedeContinuar = computed(() => {
  return identidadLimpia.value.length === 13 && !props.loading
})

const manejarInput = () => {
  identidad.value = identidad.value
      .replace(/\D/g, '')
      .slice(0, 13)
}

const continuar = () => {
  if (!puedeContinuar.value) {
    return
  }

  emit('continuar', identidadLimpia.value)
}

const volver = () => {
  emit('volver')
}
</script>

<template>
  <section class="mx-auto w-full max-w-[520px] px-5 py-10 sm:py-14">

    <!-- VOLVER -->
    <button
        type="button"
        class="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-gray-950"
        @click="volver"
    >
      <UIcon
          name="i-lucide-arrow-left"
          class="size-4"
      />

      Volver
    </button>

    <!-- ENCABEZADO -->
    <div class="mb-8">

      <div
          class="mb-5 flex size-12 items-center justify-center rounded-full bg-blue-50 text-blue-700"
      >
        <UIcon
            name="i-lucide-id-card"
            class="size-6"
        />
      </div>

      <h1 class="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
        Consulta tus opciones
      </h1>

      <p class="mt-3 text-sm leading-6 text-gray-500">
        Ingresa tu número de identidad para consultar las promociones y opciones
        de financiamiento disponibles para este artículo.
      </p>

    </div>

    <!-- FORMULARIO -->
    <form
        class="space-y-5"
        @submit.prevent="continuar"
    >

      <div>

        <label
            for="identidad"
            class="mb-2 block text-sm font-semibold text-gray-800"
        >
          Número de identidad
        </label>

        <div class="relative">

          <UIcon
              name="i-lucide-id-card"
              class="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-400"
          />

          <input
              id="identidad"
              v-model="identidad"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              maxlength="13"
              placeholder="Ej. 0801199012345"
              class="h-14 w-full rounded-xl border border-gray-300 bg-white pl-12 pr-4 text-base text-gray-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              @input="manejarInput"
          >

        </div>

        <div class="mt-2 flex items-center justify-between">

          <span class="text-xs text-gray-400">
            Sin guiones ni espacios
          </span>

          <span
              class="text-xs"
              :class="identidadLimpia.length === 13
                ? 'font-medium text-green-600'
                : 'text-gray-400'"
          >
            {{ identidadLimpia.length }}/13
          </span>

        </div>

      </div>

      <!-- ERROR -->
      <div
          v-if="error"
          class="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
      >
        <UIcon
            name="i-lucide-circle-alert"
            class="mt-0.5 size-4 shrink-0"
        />

        <span>
          {{ error }}
        </span>
      </div>

      <!-- BOTÓN -->
      <button
          type="submit"
          :disabled="!puedeContinuar"
          class="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
      >

        <UIcon
            v-if="loading"
            name="i-lucide-loader-circle"
            class="size-5 animate-spin"
        />

        <template v-else>
          Consultar

          <UIcon
              name="i-lucide-arrow-right"
              class="size-4"
          />
        </template>

      </button>

    </form>

    <!-- SEGURIDAD -->
    <div class="mt-6 flex items-start gap-2 text-xs leading-5 text-gray-400">

      <UIcon
          name="i-lucide-shield-check"
          class="mt-0.5 size-4 shrink-0"
      />

      <span>
        Tus datos se utilizan únicamente para consultar las opciones disponibles.
      </span>

    </div>

  </section>
</template>
