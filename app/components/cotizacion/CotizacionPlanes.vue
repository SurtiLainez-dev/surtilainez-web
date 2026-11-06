<script setup lang="ts">
import type { CotizacionPlan } from '~/types/cotizacion'

const props = withDefaults(
    defineProps<{
      planes: CotizacionPlan[]
      loading?: boolean
    }>(),
    {
      planes: () => [],
      loading: false
    }
)

const emit = defineEmits<{
  seleccionar: [ref: string]
}>()

const seleccionado = ref<string | null>(null)

const seleccionar = (plan: CotizacionPlan) => {
  if (props.loading) return

  seleccionado.value = plan.ref
}

const continuar = () => {
  if (!seleccionado.value) return
  if (props.loading) return

  emit('seleccionar', seleccionado.value)
}
</script>

<template>
  <section class="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">

    <div class="mb-8">
      <div class="mb-5 flex size-12 items-center justify-center rounded-full bg-blue-50 text-blue-700">
        <UIcon
            name="i-lucide-badge-percent"
            class="size-6"
        />
      </div>

      <h1 class="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
        Selecciona una promoción
      </h1>

      <p class="mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
        Estas son las opciones disponibles para financiar este artículo.
      </p>
    </div>

    <div
        v-if="loading && !planes.length"
        class="py-16 text-center"
    >
      <UIcon
          name="i-lucide-loader-circle"
          class="mx-auto size-7 animate-spin text-blue-700"
      />

      <p class="mt-3 text-sm text-gray-500">
        Consultando promociones...
      </p>
    </div>

    <div
        v-else-if="!planes.length"
        class="rounded-2xl border border-gray-200 bg-white p-8 text-center"
    >
      <UIcon
          name="i-lucide-circle-slash-2"
          class="mx-auto size-8 text-gray-400"
      />

      <h2 class="mt-4 font-semibold text-gray-950">
        No hay promociones disponibles
      </h2>

      <p class="mt-2 text-sm text-gray-500">
        Actualmente este artículo no tiene planes activos.
      </p>
    </div>

    <div
        v-else
        class="space-y-3"
    >
      <button
          v-for="plan in planes"
          :key="plan.ref"
          type="button"
          :disabled="loading"
          class="flex w-full items-center gap-4 rounded-2xl border bg-white p-5 text-left transition"
          :class="
            seleccionado === plan.ref
              ? 'border-blue-600 ring-2 ring-blue-100'
              : 'border-gray-200 hover:border-blue-300'
          "
          @click="seleccionar(plan)"
      >
        <div
            class="flex size-11 shrink-0 items-center justify-center rounded-full"
            :class="
              seleccionado === plan.ref
                ? 'bg-blue-700 text-white'
                : 'bg-blue-50 text-blue-700'
            "
        >
          <UIcon
              name="i-lucide-badge-percent"
              class="size-5"
          />
        </div>

        <div class="min-w-0 flex-1">
          <div class="text-xs font-medium text-gray-400">
            Opción de financiamiento
          </div>

          <div class="mt-1 text-base font-semibold text-gray-950 sm:text-lg">
            {{ plan.nombre }}
          </div>
        </div>

        <div
            class="flex size-6 shrink-0 items-center justify-center rounded-full border"
            :class="
              seleccionado === plan.ref
                ? 'border-blue-700 bg-blue-700 text-white'
                : 'border-gray-300 bg-white text-transparent'
            "
        >
          <UIcon
              name="i-lucide-check"
              class="size-4"
          />
        </div>
      </button>
    </div>

    <button
        v-if="planes.length"
        type="button"
        :disabled="!seleccionado || loading"
        class="mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        @click="continuar"
    >
      <UIcon
          v-if="loading"
          name="i-lucide-loader-circle"
          class="size-5 animate-spin"
      />

      <template v-else>
        Ver condiciones

        <UIcon
            name="i-lucide-arrow-right"
            class="size-4"
        />
      </template>
    </button>

    <div class="mt-6 flex items-start gap-2 text-xs leading-5 text-gray-400">
      <UIcon
          name="i-lucide-shield-check"
          class="mt-0.5 size-4 shrink-0"
      />

      <span>
        Las condiciones finales están sujetas a validación.
      </span>
    </div>

  </section>
</template>
