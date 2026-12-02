<script setup lang="ts">
definePageMeta({ key: route => route.path })
useSeoMeta({ title: 'Validación de recibo', robots: 'noindex, nofollow' })
const token = String(useRoute().params.id)
const url = '/api/web/qr/' + encodeURIComponent(token)
const valido = /^[A-Za-z0-9_-]{15}$/.test(token)
const { data, status, error } = useFetch<{ referencia: string; detalle: string; tipo: string }>(url, {
  server: false,
  immediate: valido,
  retry: false,
})
</script>

<template>
  <section class="bg-[var(--lainez-background)] py-9 sm:py-16">
    <AppContainer>
      <div class="mx-auto max-w-4xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
        <NuxtLink to="/utilidades/validar-recibo" class="text-sm font-medium text-[var(--lainez-blue)]">Validar otro recibo</NuxtLink>
        <h1 class="mt-4 text-2xl font-semibold sm:text-3xl">Validación de recibo</h1>
        <p v-if="!valido || error" class="mt-4 text-red-700" role="alert">
          {{ !valido || error?.statusCode === 404 ? 'No se encontró el recibo.' : 'No fue posible validar el recibo. Intenta nuevamente.' }}
        </p>
        <p v-else-if="status !== 'success'" class="mt-4 text-gray-600" role="status">Validando el código…</p>
        <div v-else-if="data" class="mt-5 space-y-4">
          <p class="font-semibold text-green-700">Recibo válido de Surtidora Laínez</p>
          <p class="break-words">Referencia {{ data.referencia }}</p>
          <p v-if="data.detalle" class="break-words text-gray-600">{{ data.detalle }}</p>
          <UButton :to="url + '/pdf'" external target="_blank" rel="noopener noreferrer" label="Abrir recibo en PDF" icon="i-lucide-file-text" />
          <iframe :src="url + '/pdf'" title="Vista previa del recibo" loading="lazy" class="hidden h-[70vh] w-full rounded-xl border border-gray-200 lg:block" />
        </div>
      </div>
    </AppContainer>
  </section>
</template>
