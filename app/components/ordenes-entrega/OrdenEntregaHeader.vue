<script setup lang="ts">
defineProps<{
  codigo: string
  cliente: string
}>()
</script>

<template>
  <!--
  |--------------------------------------------------------------------------
  | HEADER SUPERIOR
  |--------------------------------------------------------------------------
  -->

  <header
      class="
        sticky
        top-0
        z-40
        border-b
        border-slate-200/80
        bg-white/95
        backdrop-blur-xl
      "
  >
    <div
        class="
          mx-auto
          flex
          h-[72px]
          w-full
          max-w-2xl
          items-center
          justify-between
          px-4
        "
    >
      <div class="flex items-center gap-3">
        <div
            class="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-slate-900
              text-xs
              font-black
              text-white
            "
        >
          SL
        </div>

        <div>
          <div
              class="
                text-sm
                font-bold
                leading-tight
                text-slate-900
              "
          >
            Surtidora Laínez
          </div>

          <div
              class="
                mt-0.5
                text-[10px]
                text-slate-400
              "
          >
            Recepción digital
          </div>
        </div>
      </div>

      <div
          class="
            flex
            items-center
            gap-1.5
            rounded-full
            bg-emerald-50
            px-2.5
            py-1.5
            text-[10px]
            font-bold
            text-emerald-700
          "
      >
        <UIcon
            name="i-lucide-shield-check"
            class="h-3.5 w-3.5"
        />

        Seguro
      </div>
    </div>
  </header>

  <!--
  |--------------------------------------------------------------------------
  | PRESENTACIÓN DE LA ORDEN
  |--------------------------------------------------------------------------
  -->

  <section
      class="
        mx-auto
        w-full
        max-w-2xl
        px-4
        pb-6
        pt-8
      "
  >
    <div
        class="
          text-[10px]
          font-black
          tracking-[0.16em]
          text-slate-400
        "
    >
      ORDEN DE ENTREGA
    </div>

    <h1
        class="
          mt-1
          text-2xl
          font-black
          tracking-tight
          text-slate-900
          sm:text-3xl
        "
    >
      {{ codigo }}
    </h1>

    <p
        class="
          mt-3
          text-sm
          leading-6
          text-slate-500
        "
    >
      Hola

      <strong class="text-slate-700">
        {{ cliente }}
      </strong>.

      Antes de confirmar tu entrega,
      revisa cuidadosamente cada uno
      de tus productos.
    </p>
  </section>
</template>
