<script setup lang="ts">
useSeoMeta({ title: 'Utilidades' })
</script>

<template>
  <section class="bg-[var(--lainez-background)] py-9 sm:py-16">
    <AppContainer>
      <h1 class="text-3xl font-semibold sm:text-4xl">Utilidades</h1>
      <div class="mt-6 grid max-w-4xl gap-4 sm:grid-cols-2">
        <NuxtLink to="/utilidades/traspasos" class="block rounded-2xl border border-gray-200 bg-white p-6 hover:border-blue-600">
          <UIcon name="i-lucide-route" class="size-7 text-[var(--lainez-blue)]" />
          <h2 class="mt-3 text-xl font-semibold">Consultar traspaso</h2>
          <p class="mt-1 text-sm text-gray-600">Revisa el estado del trámite de tu motocicleta.</p>
        </NuxtLink>
        <NuxtLink to="/utilidades/garantias/nueva" class="block rounded-2xl border border-gray-200 bg-white p-6 hover:border-blue-600">
          <UIcon name="i-lucide-shield-check" class="size-7 text-[var(--lainez-blue)]" />
          <h2 class="mt-3 text-xl font-semibold">Garantías</h2>
          <p class="mt-1 text-sm text-gray-600">Crear una ficha de garantía</p>
        </NuxtLink>
        <NuxtLink to="/utilidades/validar-recibo" class="block rounded-2xl border border-gray-200 bg-white p-6 hover:border-blue-600">
          <UIcon name="i-lucide-qr-code" class="size-7 text-[var(--lainez-blue)]" />
          <h2 class="mt-3 text-xl font-semibold">Validar recibo</h2>
          <p class="mt-1 text-sm text-gray-600">Consulta el código impreso junto al QR.</p>
        </NuxtLink>
      </div>
    </AppContainer>
  </section>
</template>
