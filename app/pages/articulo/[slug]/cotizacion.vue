<script setup lang="ts">
const route = useRoute()

const slug = computed(() => String(route.params.slug || ''))

const {
  articulo,
  cliente,
  clienteExiste,
  planes,
  planSeleccionado,
  resultado,
  paso,
  cargando,
  procesando,
  error,
  volverPlanes,
  iniciar,
  comenzarCotizacion,
  verificarIdentidad,
  guardarDatosCliente,
  seleccionarPlan,
  calcular,

  volverArticulo,
  volverIdentidad
} = useCotizacion()

const inicializado = ref(false)

const cargarCotizacion = async () => {
  inicializado.value = false

  try {
    await iniciar(slug.value)
  } catch (e) {
    console.error('Error iniciando cotización:', e)
  } finally {
    inicializado.value = true
  }
}

const consultarIdentidad = async (identidad: string) => {
  try {
    const response = await verificarIdentidad(identidad)

    console.log('RESPUESTA IDENTIDAD:', response)
    console.log('CLIENTE:', cliente.value)
    console.log('CLIENTE EXISTE:', clienteExiste.value)
    console.log('PASO:', paso.value)
  } catch (e) {
    console.error('Error verificando identidad:', e)
  }
}

const continuarCliente = async (datos: {
  nombre: string
  apellido: string
  telefono: string
  codigo_pais: string
}) => {
  try {
    await guardarDatosCliente(datos)
  } catch (e) {
    console.error('Error guardando cliente:', e)
  }
}

const seleccionarPlanActual = async (planRef: string) => {
  try {
    await seleccionarPlan(planRef)
  } catch (e) {
    console.error('Error seleccionando plan:', e)
  }
}

const calcularPlan = async (
    prima: number,
    meses: number
) => {
  try {
    await calcular(prima, meses)
  } catch (e) {
    console.error('Error calculando plan:', e)
  }
}

onMounted(() => {
  cargarCotizacion()
})

watch(slug, (nuevo, anterior) => {
  if (nuevo && nuevo !== anterior) {
    cargarCotizacion()
  }
})
</script>

<template>
  <main class="min-h-screen bg-white">

    <!-- CARGANDO -->
    <CotizacionCargando
        v-if="!inicializado || cargando"
    />

    <!-- ERROR INICIAL -->
    <div
        v-else-if="error && !articulo"
        class="mx-auto max-w-xl px-4 py-16"
    >
      <div
          class="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm"
      >
        <UIcon
            name="i-lucide-circle-alert"
            class="mx-auto mb-4 size-10 text-red-500"
        />

        <h1 class="text-xl font-semibold text-gray-950">
          No pudimos abrir esta cotización
        </h1>

        <p class="mt-2 text-sm text-gray-500">
          {{ error }}
        </p>
      </div>
    </div>

    <!-- COTIZACIÓN -->
    <template v-else-if="articulo">

      <!-- PASO 1: ARTÍCULO -->
      <CotizacionArticulo
          v-if="paso === 'ARTICULO'"
          :articulo="articulo"
          @cotizar="comenzarCotizacion"
      />

      <!-- PASO 2: IDENTIDAD -->
      <CotizacionIdentidad
          v-else-if="paso === 'IDENTIDAD'"
          :loading="procesando"
          :error="error"
          @continuar="consultarIdentidad"
          @volver="volverArticulo"
      />

      <!-- PASO 3: DATOS CLIENTE -->
      <CotizacionClienteDatos
          v-else-if="
      paso === 'DATOS_CLIENTE' &&
      cliente
    "
          :cliente="cliente"
          :existe="clienteExiste === true"
          :loading="procesando"
          :error="error"
          @continuar="guardarDatosCliente"
      />

      <!-- PASO 4: PLANES -->
      <CotizacionPlanes
          v-else-if="paso === 'PLANES'"
          :planes="planes"
          :loading="procesando"
          :error="error"
          @seleccionar="seleccionarPlanActual"
          @volver="volverIdentidad"
      />

      <!-- PASO 5: CONDICIONES -->
      <CotizacionCondiciones
          v-else-if="
      paso === 'CONDICIONES' &&
      planSeleccionado
    "
          :plan="planSeleccionado"
          :loading="procesando"
          @calcular="calcular"
          @volver="volverPlanes"
      />

      <!-- PASO 6: RESULTADO -->
      <CotizacionResultado
          v-else-if="
            paso === 'RESULTADO' &&
            resultado
          "
          :resultado="resultado"
      />

      <!-- DEBUG TEMPORAL -->
      <div
          v-else
          class="mx-auto max-w-xl px-4 py-16"
      >
        <div class="rounded-xl border border-red-200 bg-red-50 p-5">
          <div class="font-semibold text-red-800">
            No se encontró componente para este paso
          </div>

          <div class="mt-3 text-sm text-red-700">
            Paso actual: {{ paso }}
          </div>

          <pre class="mt-4 overflow-auto text-xs">{{ cliente }}</pre>
        </div>
      </div>

    </template>

    <!-- SIN ARTÍCULO -->
    <div
        v-else
        class="mx-auto max-w-xl px-4 py-16"
    >
      <div
          class="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm"
      >
        No se recibió información del artículo.
      </div>
    </div>

  </main>
</template>
