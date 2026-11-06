<script setup lang="ts">
import type {
  OrdenEntregaArticulo
} from '~/types/orden-entrega'

import type {
  RevisionArticulo,
  RevisionKey
} from '~/composables/ordenes-entrega/useOrdenEntregaRevision'

defineProps<{
  articulo: OrdenEntregaArticulo
  index: number
  total: number
  revision: RevisionArticulo

  verificaciones: Array<{
    key: RevisionKey
    titulo: string
    descripcion: string
    icon: string
  }>

  cantidadChecks: number
  puedeRecibir: boolean
}>()

const emit = defineEmits<{
  (
      e: 'toggle',
      key: RevisionKey
  ): void

  (
      e: 'recibir'
  ): void

  (
      e: 'no-recibir'
  ): void

  (
      e: 'cancelar-no-recibir'
  ): void

  (
      e: 'volver-pendiente'
  ): void
}>()
</script>

<template>
  <section
      class="
        mb-5
        overflow-hidden
        rounded-2xl
        border
        bg-white
        shadow-sm
        transition
      "
      :class="
        revision.estado_recepcion === 'RECIBIDO'
          ? 'border-emerald-300'
          : revision.estado_recepcion === 'NO_RECIBIDO'
            ? 'border-red-300'
            : 'border-slate-200'
      "
  >
    <!-- HEADER -->

    <div
        class="
          flex
          min-h-11
          items-center
          justify-between
          border-b
          border-slate-100
          bg-slate-50
          px-4
          py-2.5
        "
    >
      <div
          class="
            text-[9px]
            font-black
            tracking-[0.12em]
            text-slate-400
          "
      >
        ARTÍCULO {{ index + 1 }} DE {{ total }}
      </div>

      <div
          v-if="revision.estado_recepcion !== 'PENDIENTE'"
          class="
            flex
            items-center
            gap-1
            text-[10px]
            font-bold
          "
          :class="
            revision.estado_recepcion === 'RECIBIDO'
              ? 'text-emerald-700'
              : 'text-red-600'
          "
      >
        <UIcon
            :name="
              revision.estado_recepcion === 'RECIBIDO'
                ? 'i-lucide-circle-check'
                : 'i-lucide-circle-alert'
            "
            class="h-3.5 w-3.5"
        />

        {{
          revision.estado_recepcion === 'RECIBIDO'
              ? 'Recibido'
              : 'No recibido'
        }}
      </div>
    </div>

    <!-- PRODUCTO -->

    <div class="p-4">
      <div class="flex items-center gap-3">
        <div
            class="
              flex
              h-14
              w-14
              shrink-0
              items-center
              justify-center
              rounded-2xl
              bg-slate-100
              text-slate-500
            "
        >
          <UIcon
              name="i-lucide-package"
              class="h-7 w-7"
          />
        </div>

        <div class="min-w-0">
          <h3
              class="
                text-base
                font-bold
                leading-5
                text-slate-900
              "
          >
            {{ articulo.nombre }}
          </h3>

          <div
              v-if="articulo.marca"
              class="
                mt-1
                text-xs
                font-medium
                text-slate-400
              "
          >
            {{ articulo.marca.nombre }}
          </div>
        </div>
      </div>

      <div
          v-if="
            articulo.modelo ||
            articulo.serie ||
            articulo.codigo
          "
          class="
            mt-4
            grid
            gap-3
            rounded-xl
            bg-slate-50
            p-3
            sm:grid-cols-2
          "
      >
        <div v-if="articulo.codigo">
          <div class="text-[9px] text-slate-400">
            Código
          </div>

          <div
              class="
                mt-0.5
                text-xs
                font-semibold
                text-slate-700
              "
          >
            {{ articulo.codigo }}
          </div>
        </div>

        <div v-if="articulo.modelo">
          <div class="text-[9px] text-slate-400">
            Modelo
          </div>

          <div
              class="
                mt-0.5
                text-xs
                font-semibold
                text-slate-700
              "
          >
            {{ articulo.modelo }}
          </div>
        </div>

        <div
            v-if="articulo.serie"
            class="sm:col-span-2"
        >
          <div class="text-[9px] text-slate-400">
            Número de serie
          </div>

          <div
              class="
                mt-0.5
                break-all
                text-xs
                font-semibold
                text-slate-700
              "
          >
            {{ articulo.serie }}
          </div>
        </div>
      </div>
    </div>

    <!-- VERIFICACIÓN -->

    <div
        class="
          flex
          items-center
          justify-between
          border-t
          border-slate-100
          px-4
          py-3
        "
    >
      <div>
        <div
            class="
              text-[9px]
              font-black
              tracking-wider
              text-slate-400
            "
        >
          VERIFICACIÓN
        </div>

        <div
            class="
              mt-0.5
              text-sm
              font-bold
              text-slate-800
            "
        >
          Revisa este artículo
        </div>
      </div>

      <div
          class="
            rounded-full
            bg-slate-100
            px-2.5
            py-1
            text-[10px]
            font-bold
            text-slate-500
          "
      >
        {{ cantidadChecks }} / {{ verificaciones.length }}
      </div>
    </div>

    <!-- CHECKS -->

    <div class="px-3">
      <button
          v-for="check in verificaciones"
          :key="check.key"
          type="button"
          class="
            flex
            w-full
            items-center
            gap-3
            border-t
            border-slate-100
            px-1
            py-3.5
            text-left
            transition
            active:bg-slate-50
          "
          @click="emit('toggle', check.key)"
      >
        <div
            class="
              flex
              h-7
              w-7
              shrink-0
              items-center
              justify-center
              rounded-lg
              border-2
              transition
            "
            :class="
              revision[check.key]
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-300 bg-white'
            "
        >
          <UIcon
              v-if="revision[check.key]"
              name="i-lucide-check"
              class="h-4 w-4"
          />
        </div>

        <div class="min-w-0 flex-1">
          <div
              class="
                text-xs
                font-bold
                text-slate-700
              "
          >
            {{ check.titulo }}
          </div>

          <div
              class="
                mt-0.5
                text-[10px]
                leading-4
                text-slate-400
              "
          >
            {{ check.descripcion }}
          </div>
        </div>

        <UIcon
            :name="check.icon"
            class="
              h-5
              w-5
              shrink-0
              text-slate-300
            "
        />
      </button>
    </div>

    <!-- OBSERVACIÓN -->

    <div
        class="
          border-t
          border-slate-100
          bg-slate-50
          p-4
        "
    >
      <UFormField
          label="Observación"
          hint="Opcional"
      >
        <UTextarea
            v-model="revision.observacion"
            placeholder="Escribe aquí cualquier detalle que quieras dejar registrado..."
            autoresize
            :rows="2"
            class="w-full"
        />
      </UFormField>
    </div>

    <!-- DECISIÓN -->

    <div
        class="
          border-t
          border-slate-100
          p-4
        "
    >
      <div
          v-if="revision.estado_recepcion === 'PENDIENTE'"
          class="space-y-3"
      >
        <button
            type="button"
            class="
              flex
              w-full
              items-center
              gap-3
              rounded-xl
              border
              p-3
              text-left
              transition
            "
            :class="
              puedeRecibir
                ? 'border-emerald-200 bg-emerald-50'
                : 'cursor-not-allowed border-slate-200 bg-slate-50 opacity-60'
            "
            :disabled="!puedeRecibir"
            @click="emit('recibir')"
        >
          <div
              class="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-emerald-600
                text-white
              "
          >
            <UIcon
                name="i-lucide-check"
                class="h-5 w-5"
            />
          </div>

          <div class="flex-1">
            <div
                class="
                  text-xs
                  font-bold
                  text-slate-800
                "
            >
              Recibir este artículo
            </div>

            <div
                class="
                  mt-0.5
                  text-[10px]
                  leading-4
                  text-slate-500
                "
            >
              Confirma al menos 4 verificaciones
              para recibir este producto.
            </div>
          </div>
        </button>

        <button
            type="button"
            class="
              flex
              w-full
              items-center
              gap-3
              rounded-xl
              border
              border-red-200
              bg-red-50
              p-3
              text-left
              transition
              active:bg-red-100
            "
            @click="emit('no-recibir')"
        >
          <div
              class="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-red-100
                text-red-600
              "
          >
            <UIcon
                name="i-lucide-triangle-alert"
                class="h-5 w-5"
            />
          </div>

          <div class="flex-1">
            <div
                class="
                  text-xs
                  font-bold
                  text-red-700
                "
            >
              Hay un problema y no puedo recibirlo
            </div>

            <div
                class="
                  mt-0.5
                  text-[10px]
                  leading-4
                  text-red-600/70
                "
            >
              Selecciona esta opción si el artículo
              presenta un problema que impide aceptar
              la entrega.
            </div>
          </div>

          <UIcon
              name="i-lucide-chevron-right"
              class="h-4 w-4 text-red-400"
          />
        </button>
      </div>

      <!-- RECIBIDO -->

      <div
          v-else-if="revision.estado_recepcion === 'RECIBIDO'"
          class="
            flex
            items-center
            gap-3
            rounded-xl
            border
            border-emerald-200
            bg-emerald-50
            p-4
          "
      >
        <div
            class="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-emerald-600
              text-white
            "
        >
          <UIcon
              name="i-lucide-check"
              class="h-5 w-5"
          />
        </div>

        <div class="flex-1">
          <div
              class="
                text-xs
                font-bold
                text-emerald-800
              "
          >
            Artículo aceptado
          </div>

          <div
              class="
                mt-0.5
                text-[10px]
                text-emerald-700
              "
          >
            Este artículo será registrado
            como recibido.
          </div>
        </div>

        <button
            type="button"
            class="
              text-[10px]
              font-bold
              text-slate-500
              underline
            "
            @click="emit('volver-pendiente')"
        >
          Cambiar
        </button>
      </div>

      <!-- NO RECIBIDO -->

      <div
          v-else
          class="
            rounded-xl
            border
            border-red-200
            bg-red-50
            p-4
          "
      >
        <div class="flex gap-3">
          <UIcon
              name="i-lucide-triangle-alert"
              class="
                mt-0.5
                h-5
                w-5
                shrink-0
                text-red-600
              "
          />

          <div>
            <div
                class="
                  text-sm
                  font-bold
                  text-red-800
                "
            >
              No puedo recibir este artículo
            </div>

            <p
                class="
                  mt-1
                  text-[10px]
                  leading-4
                  text-red-700/80
                "
            >
              Describe claramente el problema.
              Esta información quedará registrada
              en la constancia de entrega.
            </p>
          </div>
        </div>

        <UFormField
            label="¿Cuál es el problema?"
            required
            class="mt-4"
        >
          <UTextarea
              v-model="revision.motivo_no_recepcion"
              placeholder="Ejemplo: está golpeado, el color no corresponde, presenta daño, falta una pieza..."
              autoresize
              :rows="3"
              class="w-full"
          />
        </UFormField>

        <div
            class="
              mt-3
              text-[10px]
              text-red-600
            "
        >
          Escribe al menos 5 caracteres
          para registrar el problema.
        </div>

        <button
            type="button"
            class="
              mt-3
              text-[10px]
              font-bold
              text-red-700
              underline
              underline-offset-2
            "
            @click="emit('cancelar-no-recibir')"
        >
          Cancelar reporte
        </button>
      </div>
    </div>
  </section>
</template>
