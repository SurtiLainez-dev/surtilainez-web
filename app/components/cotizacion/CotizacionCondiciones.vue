<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface Plan {
  id: number
  nombre: string

  categoria_plan: 'FINANCIAMIENTO' | 'CUOTA_NIVELADA' | 'CONTADO_CUOTAS'

  tipo_venta: string
  tipo_calculo: string

  precio_final: number
  porcentaje_precio_contado: number
  descuento_monto: number
  descuento_porcentaje: number

  plazo_meses: number
  cantidad_cuotas: number
  maximo_cuotas: number

  requiere_prima: boolean
  modo_prima: string

  prima_sugerida: number
  prima_minima_monto: number
  prima_minima_porcentaje: number

  cuota_sugerida: number

  aplica_interes: boolean
  tasa_interes_anual: number

  es_precio_fijo: boolean

  frecuencia: string
}

const props = defineProps<{
  plan: Plan
  loading?: boolean
}>()

const emit = defineEmits<{
  calcular: [prima: number, meses: number]
  volver: []
}>()

const prima = ref(0)

const meses = ref(0)

const moneda = (valor: number | string | null | undefined) => {
  return Number(valor || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

const cargarPlan = () => {
  prima.value = Number(
      props.plan.prima_sugerida || 0
  )

  meses.value = Number(
      props.plan.plazo_meses || 0
  )
}

watch(
    () => props.plan,
    () => cargarPlan(),
    {
      immediate: true,
      deep: true
    }
)

const esFinanciamiento = computed(() => {
  return props.plan.categoria_plan === 'FINANCIAMIENTO'
})

const esCuotaNivelada = computed(() => {
  return props.plan.categoria_plan === 'CUOTA_NIVELADA'
})

const esContadoCuotas = computed(() => {
  return props.plan.categoria_plan === 'CONTADO_CUOTAS'
})

const tituloTipoPlan = computed(() => {
  if (esCuotaNivelada.value) {
    return 'Cuotas niveladas'
  }

  if (esContadoCuotas.value) {
    return 'Precio de contado a pagos'
  }

  return 'Financiamiento'
})

const descripcionPlan = computed(() => {
  if (esCuotaNivelada.value) {
    return 'Configura las condiciones disponibles para este plan de cuotas niveladas.'
  }

  if (esContadoCuotas.value) {
    return 'Consulta las condiciones disponibles para pagar el precio de contado en cuotas.'
  }

  return 'Configura las condiciones disponibles para este plan de financiamiento.'
})

const puedeCalcular = computed(() => {
  if (props.loading) {
    return false
  }

  if (meses.value <= 0) {
    return false
  }

  if (
      props.plan.requiere_prima &&
      prima.value < 0
  ) {
    return false
  }

  return true
})

const calcular = () => {
  if (!puedeCalcular.value) {
    return
  }

  emit(
      'calcular',
      Number(prima.value),
      Number(meses.value)
  )
}

const volver = () => {
  emit('volver')
}
</script>

<template>
  <section class="mx-auto w-full max-w-[760px] px-4 py-10 md:py-16">

    <!-- VOLVER -->
    <button
        type="button"
        class="mb-10 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900"
        @click="volver"
    >
      <UIcon
          name="i-lucide-arrow-left"
          class="size-4"
      />

      Cambiar plan
    </button>

    <!-- ENCABEZADO -->
    <div class="mb-10">

      <div
          class="mb-5 flex size-12 items-center justify-center rounded-full bg-blue-50 text-[var(--lainez-blue)]"
      >
        <UIcon
            name="i-lucide-wallet-cards"
            class="size-6"
        />
      </div>

      <div class="text-sm font-semibold text-[var(--lainez-blue)]">
        Plan de pago
      </div>

      <h1 class="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
        {{ plan.nombre }}
      </h1>

      <p class="mt-3 text-sm leading-6 text-gray-500">
        {{ descripcionPlan }}
      </p>

    </div>

    <!-- RESUMEN DEL PLAN -->
    <div class="mb-8 grid gap-3 sm:grid-cols-2">

      <div class="rounded-2xl bg-gray-50 p-5">
        <div class="text-xs font-medium text-gray-400">
          Tipo de plan
        </div>

        <div class="mt-1 text-base font-semibold text-gray-950">
          {{ tituloTipoPlan }}
        </div>
      </div>

      <div class="rounded-2xl bg-gray-50 p-5">
        <div class="text-xs font-medium text-gray-400">
          Plazo
        </div>

        <div class="mt-1 text-base font-semibold text-gray-950">
          {{ plan.plazo_meses }} meses
        </div>
      </div>

    </div>

    <!-- REFERENCIAS DEL PLAN -->
    <div class="mb-8 grid gap-3 sm:grid-cols-2">

      <!-- PRIMA SUGERIDA -->
      <div class="rounded-2xl border border-gray-200 bg-white p-5">

        <div class="text-xs font-medium text-gray-400">
          Prima sugerida
        </div>

        <div class="mt-2 text-2xl font-bold text-gray-950">
          L {{ moneda(plan.prima_sugerida) }}
        </div>

        <div
            v-if="plan.prima_minima_monto > 0"
            class="mt-1 text-xs text-gray-400"
        >
          Prima mínima L {{ moneda(plan.prima_minima_monto) }}
        </div>

      </div>

      <!-- CUOTA SUGERIDA -->
      <div class="rounded-2xl border border-gray-200 bg-white p-5">

        <div class="text-xs font-medium text-gray-400">
          Cuota sugerida
        </div>

        <div class="mt-2 text-2xl font-bold text-gray-950">
          L {{ moneda(plan.cuota_sugerida) }}
        </div>

        <div class="mt-1 text-xs text-gray-400">
          Pago mensual
        </div>

      </div>

    </div>

    <form
        class="space-y-6"
        @submit.prevent="calcular"
    >

      <!-- PRIMA -->
      <div>

        <label class="mb-2 block text-sm font-semibold text-gray-800">
          Prima
        </label>

        <div class="relative">

          <span
              class="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-500"
          >
            L
          </span>

          <input
              v-model.number="prima"
              type="number"
              min="0"
              step="0.01"
              class="h-14 w-full rounded-xl border border-gray-300 bg-white pl-10 pr-4 text-base font-medium text-gray-950 outline-none transition focus:border-[var(--lainez-blue)] focus:ring-2 focus:ring-blue-100"
          >

        </div>

        <div class="mt-2 flex items-center justify-between gap-4 text-xs">

          <span class="text-gray-400">
            Puedes modificar la prima para realizar la simulación.
          </span>

          <span class="font-semibold text-gray-600">
            Sugerida: L {{ moneda(plan.prima_sugerida) }}
          </span>

        </div>

      </div>

      <!-- PLAZO -->
      <div>

        <label class="mb-2 block text-sm font-semibold text-gray-800">
          Plazo
        </label>

        <div
            class="flex h-14 items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4"
        >

          <div class="flex items-center gap-3">

            <UIcon
                name="i-lucide-calendar-days"
                class="size-5 text-gray-400"
            />

            <span class="text-sm font-semibold text-gray-900">
              {{ meses }} meses
            </span>

          </div>

          <span class="text-xs font-medium text-gray-400">
            Plazo del plan
          </span>

        </div>

      </div>

      <!-- INFORMACIÓN DE PAGOS -->
      <div
          class="flex items-start gap-3 rounded-xl bg-blue-50 px-4 py-4"
      >

        <UIcon
            name="i-lucide-calendar-check"
            class="mt-0.5 size-5 shrink-0 text-[var(--lainez-blue)]"
        />

        <div>

          <div class="text-sm font-semibold text-gray-900">
            Pagos mensuales
          </div>

          <p class="mt-1 text-xs leading-5 text-gray-600">
            En este plan de pago las cuotas están consideradas mensualmente.
            <template v-if="plan.requiere_prima">
              La prima corresponde al pago inicial y posteriormente comienzan las cuotas mensuales.
            </template>
          </p>

        </div>

      </div>

      <!-- RESUMEN -->
      <div class="rounded-2xl border border-gray-200 bg-white p-5">

        <div class="flex items-center justify-between border-b border-gray-100 pb-3">

          <span class="text-sm text-gray-500">
            Prima para esta simulación
          </span>

          <span class="text-sm font-semibold text-gray-950">
            L {{ moneda(prima) }}
          </span>

        </div>

        <div class="flex items-center justify-between pt-3">

          <span class="text-sm text-gray-500">
            Cuotas
          </span>

          <span class="text-sm font-semibold text-gray-950">
            {{ plan.cantidad_cuotas }} mensuales
          </span>

        </div>

      </div>

      <!-- BOTÓN -->
      <button
          type="submit"
          :disabled="!puedeCalcular"
          class="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[var(--lainez-blue)] px-5 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
      >

        <UIcon
            v-if="loading"
            name="i-lucide-loader-circle"
            class="size-5 animate-spin"
        />

        <template v-else>
          Calcular mi cuota

          <UIcon
              name="i-lucide-arrow-right"
              class="size-4"
          />
        </template>

      </button>

    </form>

    <div class="mt-7 flex items-start gap-2 text-xs leading-5 text-gray-400">

      <UIcon
          name="i-lucide-shield-check"
          class="mt-0.5 size-4 shrink-0"
      />

      <span>
        Esta simulación es informativa y está sujeta a las condiciones y aprobación correspondientes.
      </span>

    </div>

  </section>
</template>
