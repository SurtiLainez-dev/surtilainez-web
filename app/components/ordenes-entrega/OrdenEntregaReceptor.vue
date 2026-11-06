<script setup lang="ts">
const props = defineProps<{
  entregaFinalizada: boolean
  todosProcesados: boolean
  hayIncidencias: boolean

  nombre: string
  identidad: string
  relacion: string

  aceptaDeclaracion: boolean

  firmaData: string | null

  puedeConfirmar: boolean
  guardando: boolean

  error?: string
}>()

const emit = defineEmits<{
  (
      e: 'update:nombre',
      value: string
  ): void

  (
      e: 'update:identidad',
      value: string
  ): void

  (
      e: 'update:relacion',
      value: string
  ): void

  (
      e: 'update:aceptaDeclaracion',
      value: boolean
  ): void

  (
      e: 'abrir-declaracion'
  ): void

  (
      e: 'abrir-firma'
  ): void

  (
      e: 'confirmar'
  ): void
}>()

const opcionesRelacion = [
  {
    label: 'Soy el cliente',
    value: 'CLIENTE'
  },
  {
    label: 'Familiar',
    value: 'FAMILIAR'
  },
  {
    label: 'Empleado',
    value: 'EMPLEADO'
  },
  {
    label: 'Persona autorizada',
    value: 'AUTORIZADO'
  },
  {
    label: 'Otro',
    value: 'OTRO'
  }
]
</script>

<template>
  <section
      class="
        relative
        mt-8
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-4
        shadow-sm
        sm:p-5
      "
  >
    <!-- BLOQUEO -->

    <div
        v-if="!entregaFinalizada"
        class="
          absolute
          inset-0
          z-30
          flex
          items-center
          justify-center
          bg-white/85
          p-5
          backdrop-blur-[2px]
        "
    >
      <div class="w-full max-w-sm text-center">
        <div
            class="
              mx-auto
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-slate-100
              text-slate-600
            "
        >
          <UIcon
              name="i-lucide-lock-keyhole"
              class="h-6 w-6"
          />
        </div>

        <div
            class="
              mt-3
              text-sm
              font-bold
              text-slate-900
            "
        >
          Confirmación bloqueada
        </div>

        <p
            class="
              mt-1
              text-[11px]
              leading-5
              text-slate-500
            "
        >
          La información de quien recibe,
          la declaración y la firma se habilitarán
          cuando el personal finalice la entrega.
        </p>
      </div>
    </div>

    <div
        :class="
          !entregaFinalizada
            ? 'pointer-events-none select-none opacity-40'
            : ''
        "
    >
      <div class="flex items-center gap-3">
        <div
            class="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-xl
              bg-slate-100
              text-slate-600
            "
        >
          <UIcon
              name="i-lucide-file-pen-line"
              class="h-6 w-6"
          />
        </div>

        <div>
          <div
              class="
                text-[9px]
                font-black
                tracking-wider
                text-slate-400
              "
          >
            PASO FINAL
          </div>

          <h2
              class="
                text-lg
                font-bold
                text-slate-900
              "
          >
            Confirmar recepción
          </h2>
        </div>
      </div>

      <!-- NO PROCESADOS -->

      <div
          v-if="!todosProcesados"
          class="
            mt-5
            flex
            gap-3
            rounded-xl
            bg-slate-50
            p-4
            text-slate-500
          "
      >
        <UIcon
            name="i-lucide-lock"
            class="h-5 w-5 shrink-0"
        />

        <div>
          <div class="text-xs font-bold">
            Termina la revisión
          </div>

          <div
              class="
                mt-1
                text-[10px]
                leading-4
              "
          >
            Debes indicar si recibes o no recibes
            cada uno de los artículos antes de continuar.
          </div>
        </div>
      </div>

      <!-- FORMULARIO -->

      <div
          v-else
          class="mt-6"
      >
        <div
            v-if="hayIncidencias"
            class="
              mb-5
              flex
              gap-3
              rounded-xl
              border
              border-amber-200
              bg-amber-50
              p-4
            "
        >
          <UIcon
              name="i-lucide-triangle-alert"
              class="
                h-5
                w-5
                shrink-0
                text-amber-600
              "
          />

          <div>
            <div
                class="
                  text-xs
                  font-bold
                  text-amber-800
                "
            >
              Hay artículos no recibidos
            </div>

            <p
                class="
                  mt-1
                  text-[10px]
                  leading-4
                  text-amber-700
                "
            >
              Puedes continuar con la recepción.
              Los artículos marcados como no recibidos
              quedarán registrados junto con el motivo indicado.
            </p>
          </div>
        </div>

        <div
            class="
              mb-4
              text-sm
              font-bold
              text-slate-800
            "
        >
          ¿Quién está recibiendo?
        </div>

        <div class="space-y-4">
          <UFormField
              label="Nombre completo"
              required
          >
            <UInput
                :model-value="nombre"
                icon="i-lucide-user"
                placeholder="Nombre de quien recibe"
                size="lg"
                class="w-full"
                @update:model-value="
                  emit(
                    'update:nombre',
                    String($event || '')
                  )
                "
            />
          </UFormField>

          <UFormField label="Número de identidad">
            <UInput
                :model-value="identidad"
                icon="i-lucide-id-card"
                placeholder="Número de identidad"
                size="lg"
                class="w-full"
                @update:model-value="
                  emit(
                    'update:identidad',
                    String($event || '')
                  )
                "
            />
          </UFormField>

          <UFormField label="Relación con el cliente">
            <USelect
                :model-value="relacion"
                :items="opcionesRelacion"
                value-key="value"
                label-key="label"
                size="lg"
                class="w-full"
                @update:model-value="
                  emit(
                    'update:relacion',
                    String($event || '')
                  )
                "
            />
          </UFormField>
        </div>

        <!-- DECLARACIÓN -->

        <button
            type="button"
            class="
              mt-6
              flex
              w-full
              items-start
              gap-3
              rounded-xl
              border
              p-4
              text-left
              transition
            "
            :class="
              aceptaDeclaracion
                ? 'border-emerald-300 bg-emerald-50'
                : 'border-slate-200 bg-slate-50'
            "
            @click="
              emit(
                'update:aceptaDeclaracion',
                !aceptaDeclaracion
              )
            "
        >
          <div
              class="
                mt-0.5
                flex
                h-7
                w-7
                shrink-0
                items-center
                justify-center
                rounded-lg
                border-2
              "
              :class="
                aceptaDeclaracion
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-300 bg-white'
              "
          >
            <UIcon
                v-if="aceptaDeclaracion"
                name="i-lucide-check"
                class="h-4 w-4"
            />
          </div>

          <div>
            <div
                class="
                  text-xs
                  font-bold
                  text-slate-700
                "
            >
              Confirmo la recepción
            </div>

            <p
                class="
                  mt-1
                  text-[10px]
                  leading-[1.55]
                  text-slate-500
                "
            >
              Declaro haber revisado los artículos
              detallados en esta entrega. Los artículos
              aceptados fueron recibidos en condiciones
              satisfactorias y cualquier artículo no
              recibido o cualquier observación queda
              expresamente registrada en esta constancia.
            </p>

            <span
                class="
                  mt-2
                  inline-flex
                  text-[10px]
                  font-bold
                  text-slate-700
                  underline
                  underline-offset-2
                "
                @click.stop="
                  emit('abrir-declaracion')
                "
            >
              Leer declaración completa
            </span>
          </div>
        </button>

        <!-- FIRMA -->

        <div class="mt-7">
          <div
              class="
                flex
                items-center
                justify-between
                gap-3
              "
          >
            <div>
              <div
                  class="
                    text-xs
                    font-bold
                    text-slate-800
                  "
              >
                Firma de recibido
              </div>

              <div
                  class="
                    mt-1
                    text-[10px]
                    text-slate-400
                  "
              >
                La firma es obligatoria
                para completar la recepción.
              </div>
            </div>

            <div
                v-if="firmaData"
                class="
                  flex
                  items-center
                  gap-1
                  text-[10px]
                  font-bold
                  text-emerald-700
                "
            >
              <UIcon
                  name="i-lucide-circle-check"
                  class="h-4 w-4"
              />

              Firmado
            </div>
          </div>

          <button
              v-if="!firmaData"
              type="button"
              class="
                mt-3
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                border-2
                border-dashed
                border-slate-300
                bg-slate-50
                px-4
                py-6
                text-sm
                font-bold
                text-slate-700
                transition
                active:bg-slate-100
              "
              @click="emit('abrir-firma')"
          >
            <UIcon
                name="i-lucide-signature"
                class="h-6 w-6"
            />

            Agregar firma
          </button>

          <div
              v-else
              class="
                mt-3
                overflow-hidden
                rounded-xl
                border
                border-emerald-200
                bg-white
              "
          >
            <div
                class="
                  flex
                  h-32
                  items-center
                  justify-center
                  bg-white
                  p-3
                "
            >
              <img
                  :src="firmaData"
                  alt="Firma de recibido"
                  class="
                    max-h-full
                    max-w-full
                    object-contain
                  "
              >
            </div>

            <button
                type="button"
                class="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  border-t
                  border-slate-100
                  py-3
                  text-[10px]
                  font-bold
                  text-slate-600
                "
                @click="emit('abrir-firma')"
            >
              <UIcon
                  name="i-lucide-pen-line"
                  class="h-4 w-4"
              />

              Volver a firmar
            </button>
          </div>
        </div>

        <!-- ERROR -->

        <div
            v-if="error"
            class="
              mt-4
              rounded-xl
              border
              border-red-200
              bg-red-50
              p-3
              text-xs
              leading-5
              text-red-700
            "
        >
          {{ error }}
        </div>

        <!-- CONFIRMAR -->

        <UButton
            block
            size="xl"
            icon="i-lucide-circle-check-big"
            class="mt-6 justify-center"
            :disabled="!puedeConfirmar || guardando"
            :loading="guardando"
            @click="emit('confirmar')"
        >
          Confirmar recepción
        </UButton>
      </div>
    </div>
  </section>
</template>
