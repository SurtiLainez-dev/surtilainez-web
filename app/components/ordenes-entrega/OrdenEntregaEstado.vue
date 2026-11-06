<script setup lang="ts">
defineProps<{
  finalizada: boolean
}>()
</script>

<template>
  <section
      v-if="!finalizada"
      class="
        mt-6
        rounded-2xl
        border
        border-amber-200
        bg-amber-50
        p-4
      "
  >
    <div class="flex gap-3">
      <div
          class="
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-amber-100
            text-amber-700
          "
      >
        <UIcon
            name="i-lucide-truck"
            class="h-5 w-5"
        />
      </div>

      <div>
        <div
            class="
              text-sm
              font-bold
              text-amber-900
            "
        >
          Entrega en proceso
        </div>

        <p
            class="
              mt-1
              text-[11px]
              leading-5
              text-amber-700
            "
        >
          Puedes consultar la información
          de tu orden. La revisión de los
          artículos y la firma estarán
          disponibles cuando el personal
          finalice la entrega.
        </p>
      </div>
    </div>
  </section>

  <section
      v-else
      class="
        mt-6
        rounded-2xl
        border
        border-emerald-200
        bg-emerald-50
        p-4
      "
  >
    <div class="flex gap-3">
      <div
          class="
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-emerald-600
            text-white
          "
      >
        <UIcon
            name="i-lucide-check"
            class="h-5 w-5"
        />
      </div>

      <div>
        <div
            class="
              text-sm
              font-bold
              text-emerald-900
            "
        >
          Entrega finalizada
        </div>

        <p
            class="
              mt-1
              text-[11px]
              leading-5
              text-emerald-700
            "
        >
          Ya puedes revisar tus artículos
          y completar la constancia de recepción.
        </p>
      </div>
    </div>
  </section>
</template>
