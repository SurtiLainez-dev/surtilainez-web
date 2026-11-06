<script setup lang="ts">
defineProps<{
  fecha: string
  direccion: string
  sucursal: string
}>()
</script>

<template>
  <section
      class="
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-sm
      "
  >
    <div class="flex gap-3 p-4">
      <div
          class="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-slate-100
            text-slate-600
          "
      >
        <UIcon
            name="i-lucide-calendar-days"
            class="h-5 w-5"
        />
      </div>

      <div>
        <div class="text-[10px] text-slate-400">
          Fecha de entrega
        </div>

        <div
            class="
              mt-0.5
              text-sm
              font-semibold
              text-slate-700
            "
        >
          {{ fecha }}
        </div>
      </div>
    </div>

    <div class="ml-16 h-px bg-slate-100" />

    <div class="flex gap-3 p-4">
      <div
          class="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-slate-100
            text-slate-600
          "
      >
        <UIcon
            name="i-lucide-map-pin"
            class="h-5 w-5"
        />
      </div>

      <div>
        <div class="text-[10px] text-slate-400">
          Dirección de entrega
        </div>

        <div
            class="
              mt-0.5
              text-sm
              font-semibold
              leading-5
              text-slate-700
            "
        >
          {{ direccion || 'Dirección registrada' }}
        </div>
      </div>
    </div>

    <div class="ml-16 h-px bg-slate-100" />

    <div class="flex gap-3 p-4">
      <div
          class="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-slate-100
            text-slate-600
          "
      >
        <UIcon
            name="i-lucide-store"
            class="h-5 w-5"
        />
      </div>

      <div>
        <div class="text-[10px] text-slate-400">
          Sucursal
        </div>

        <div
            class="
              mt-0.5
              text-sm
              font-semibold
              text-slate-700
            "
        >
          {{ sucursal || 'Surtidora Laínez' }}
        </div>
      </div>
    </div>
  </section>
</template>
