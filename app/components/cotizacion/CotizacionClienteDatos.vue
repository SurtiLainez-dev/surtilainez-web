<script setup lang="ts">
import { computed, reactive, watch } from 'vue'

interface Cliente {
  nombre?: string | null
  apellido?: string | null
  telefono?: string | null
  codigo_pais?: string | null
}

const props = defineProps<{
  cliente?: Cliente | null
  existe?: boolean
  loading?: boolean
  error?: string | null
}>()

const emit = defineEmits<{
  continuar: [datos: {
    nombre: string
    apellido: string
    telefono: string
    codigo_pais: string
  }]
}>()

const form = reactive({
  nombre: '',
  apellido: '',
  telefono: '',
  codigo_pais: '504'
})

const paises = [
  {
    label: 'Honduras',
    codigo: '504',
    prefijo: '+504',
    bandera: '🇭🇳'
  },
  {
    label: 'Estados Unidos',
    codigo: '1',
    prefijo: '+1',
    bandera: '🇺🇸'
  },
  {
    label: 'España',
    codigo: '34',
    prefijo: '+34',
    bandera: '🇪🇸'
  }
]

const paisSeleccionado = computed(() => {
  return paises.find(
      pais => pais.codigo === form.codigo_pais
  ) || paises[0]
})

const cargarCliente = () => {
  form.nombre = props.cliente?.nombre || ''
  form.apellido = props.cliente?.apellido || ''
  form.telefono = props.cliente?.telefono || ''
  form.codigo_pais = String(
      props.cliente?.codigo_pais || '504'
  )
}

watch(
    () => props.cliente,
    () => cargarCliente(),
    {
      immediate: true,
      deep: true
    }
)

const cambiarTelefono = (event: Event) => {
  const input = event.target as HTMLInputElement

  let valor = input.value.replace(/\D/g, '')

  if (form.codigo_pais === '504') {
    valor = valor.slice(0, 8)
  } else if (form.codigo_pais === '1') {
    valor = valor.slice(0, 10)
  } else if (form.codigo_pais === '34') {
    valor = valor.slice(0, 9)
  }

  form.telefono = valor
  input.value = valor
}

const telefonoValido = computed(() => {
  if (form.codigo_pais === '504') {
    return form.telefono.length === 8
  }

  if (form.codigo_pais === '1') {
    return form.telefono.length === 10
  }

  if (form.codigo_pais === '34') {
    return form.telefono.length === 9
  }

  return false
})

const valido = computed(() => {
  return (
      form.nombre.trim().length >= 2 &&
      form.apellido.trim().length >= 2 &&
      telefonoValido.value
  )
})

const continuar = () => {
  if (!valido.value || props.loading) return

  emit('continuar', {
    nombre: form.nombre.trim(),
    apellido: form.apellido.trim(),
    telefono: form.telefono,
    codigo_pais: form.codigo_pais
  })
}
</script>

<template>
  <section class="mx-auto w-full max-w-[580px] px-4 py-10 md:py-16">

    <div>

      <!-- ESTADO -->
      <div
          v-if="existe"
          class="mb-7 flex items-start gap-3 rounded-xl bg-green-50 px-4 py-3"
      >
        <UIcon
            name="i-lucide-circle-check"
            class="mt-0.5 size-5 shrink-0 text-green-600"
        />

        <div>
          <div class="text-sm font-semibold text-green-900">
            Cliente encontrado
          </div>

          <p class="mt-0.5 text-xs leading-5 text-green-700">
            Encontramos tus datos. Verifica la información antes de continuar.
          </p>
        </div>
      </div>

      <div
          v-else
          class="mb-7 flex items-start gap-3 rounded-xl bg-blue-50 px-4 py-3"
      >
        <UIcon
            name="i-lucide-user-round-plus"
            class="mt-0.5 size-5 shrink-0 text-[var(--lainez-blue)]"
        />

        <div>
          <div class="text-sm font-semibold text-gray-900">
            Completa tus datos
          </div>

          <p class="mt-0.5 text-xs leading-5 text-gray-600">
            No encontramos un cliente registrado con esta identidad.
          </p>
        </div>
      </div>

      <!-- TITULO -->
      <div class="mb-7">
        <h1 class="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
          {{ existe ? 'Confirma tu información' : 'Información personal' }}
        </h1>

        <p class="mt-2 text-sm leading-6 text-gray-500">
          {{
            existe
                ? 'Confirma que tus datos sean correctos para continuar con la consulta.'
                : 'Ingresa tus datos para continuar con las opciones de financiamiento.'
          }}
        </p>
      </div>

      <!-- FORM -->
      <form
          class="space-y-5"
          @submit.prevent="continuar"
      >

        <!-- NOMBRE -->
        <div>
          <label class="mb-2 block text-sm font-semibold text-gray-800">
            Nombre
          </label>

          <input
              v-model="form.nombre"
              type="text"
              autocomplete="given-name"
              placeholder="Nombre"
              class="h-13 w-full rounded-xl border border-gray-300 bg-white px-4 text-[15px] text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-[var(--lainez-blue)] focus:ring-2 focus:ring-blue-100"
          >
        </div>

        <!-- APELLIDO -->
        <div>
          <label class="mb-2 block text-sm font-semibold text-gray-800">
            Apellido
          </label>

          <input
              v-model="form.apellido"
              type="text"
              autocomplete="family-name"
              placeholder="Apellido"
              class="h-13 w-full rounded-xl border border-gray-300 bg-white px-4 text-[15px] text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-[var(--lainez-blue)] focus:ring-2 focus:ring-blue-100"
          >
        </div>

        <!-- TELEFONO -->
        <div>
          <label class="mb-2 block text-sm font-semibold text-gray-800">
            Teléfono principal
          </label>

          <div class="flex gap-2">

            <select
                v-model="form.codigo_pais"
                class="h-13 w-[140px] shrink-0 rounded-xl border border-gray-300 bg-white px-3 text-sm font-medium text-gray-800 outline-none transition focus:border-[var(--lainez-blue)] focus:ring-2 focus:ring-blue-100"
            >
              <option
                  v-for="pais in paises"
                  :key="pais.codigo"
                  :value="pais.codigo"
              >
                {{ pais.bandera }} {{ pais.prefijo }}
              </option>
            </select>

            <input
                :value="form.telefono"
                type="tel"
                inputmode="numeric"
                autocomplete="tel-national"
                :placeholder="
                  form.codigo_pais === '504'
                    ? '99999999'
                    : form.codigo_pais === '1'
                      ? '5551234567'
                      : '612345678'
                "
                class="h-13 min-w-0 flex-1 rounded-xl border border-gray-300 bg-white px-4 text-[15px] text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-[var(--lainez-blue)] focus:ring-2 focus:ring-blue-100"
                @input="cambiarTelefono"
            >

          </div>

          <div class="mt-2 flex items-center justify-between gap-4">

            <p class="text-xs text-gray-400">
              {{ paisSeleccionado?.label }}
              {{ paisSeleccionado?.prefijo }}
            </p>

            <p
                v-if="form.telefono && !telefonoValido"
                class="text-xs text-red-500"
            >
              Número incompleto
            </p>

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

          <span>{{ error }}</span>
        </div>

        <!-- CONTINUAR -->
        <button
            type="submit"
            :disabled="!valido || loading"
            class="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[var(--lainez-blue)] px-5 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <UIcon
              v-if="loading"
              name="i-lucide-loader-circle"
              class="size-5 animate-spin"
          />

          <template v-else>
            Continuar
            <UIcon
                name="i-lucide-arrow-right"
                class="size-4"
            />
          </template>
        </button>

      </form>

      <div class="mt-6 flex items-start gap-2 text-xs leading-5 text-gray-400">
        <UIcon
            name="i-lucide-shield-check"
            class="mt-0.5 size-4 shrink-0"
        />

        <span>
          Tus datos se utilizan para consultar las opciones de financiamiento disponibles.
        </span>
      </div>

    </div>

  </section>
</template>
