<script setup lang="ts">
const props = defineProps<{
  canvas: HTMLCanvasElement | null
  tieneTrazos: boolean
}>()

const abierta =
    defineModel<boolean>({
      required: true
    })

const emit = defineEmits<{
  (
      e: 'update:canvas',
      value: HTMLCanvasElement | null
  ): void

  (
      e: 'iniciar',
      event: PointerEvent
  ): void

  (
      e: 'dibujar',
      event: PointerEvent
  ): void

  (
      e: 'terminar',
      event: PointerEvent
  ): void

  (
      e: 'limpiar'
  ): void

  (
      e: 'guardar'
  ): void
}>()

const setCanvas = (
    element: any
) => {
  emit(
      'update:canvas',
      element as HTMLCanvasElement | null
  )
}
</script>

<template>
  <UModal
      v-model:open="abierta"
      title="Firma de recibido"
      description="Firma con tu dedo o con el mouse"
      :ui="{
        content: 'sm:max-w-xl'
      }"
  >
    <template #body>
      <div>
        <div
            class="
              mb-4
              flex
              gap-3
              rounded-xl
              bg-slate-50
              p-3
            "
        >
          <UIcon
              name="i-lucide-info"
              class="
                mt-0.5
                h-4
                w-4
                shrink-0
                text-slate-500
              "
          />

          <p
              class="
                text-[10px]
                leading-4
                text-slate-500
              "
          >
            Firma dentro del espacio en blanco.
            En un teléfono puedes utilizar
            directamente tu dedo.
          </p>
        </div>

        <div
            class="
              overflow-hidden
              rounded-xl
              border-2
              border-slate-200
              bg-white
            "
        >
          <canvas
              :ref="setCanvas"
              class="
                block
                h-[300px]
                w-full
                touch-none
                bg-white
                cursor-crosshair
              "
              @pointerdown="
                emit(
                  'iniciar',
                  $event
                )
              "
              @pointermove="
                emit(
                  'dibujar',
                  $event
                )
              "
              @pointerup="
                emit(
                  'terminar',
                  $event
                )
              "
              @pointercancel="
                emit(
                  'terminar',
                  $event
                )
              "
              @pointerleave="
                emit(
                  'terminar',
                  $event
                )
              "
          />
        </div>

        <div
            class="
              mt-2
              text-center
              text-[9px]
              text-slate-400
            "
        >
          Firma de la persona que recibe
          la orden de entrega
        </div>

        <div
            v-if="!tieneTrazos"
            class="
              mt-3
              text-center
              text-[10px]
              font-medium
              text-slate-400
            "
        >
          Firma en el recuadro para habilitar
          el guardado.
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full gap-3">
        <UButton
            color="neutral"
            variant="soft"
            size="lg"
            icon="i-lucide-eraser"
            class="flex-1 justify-center"
            @click="emit('limpiar')"
        >
          Limpiar
        </UButton>

        <UButton
            size="lg"
            icon="i-lucide-check"
            class="flex-1 justify-center"
            :disabled="!tieneTrazos"
            @click="emit('guardar')"
        >
          Guardar firma
        </UButton>
      </div>
    </template>
  </UModal>
</template>
