<script setup lang="ts">
definePageMeta({ alias: ['/surti/validar_documento_qr'] })
useSeoMeta({ title: 'Validar recibo' })
const codigo = ref('')
</script>

<template>
  <section class="bg-[var(--lainez-background)] py-9 sm:py-16">
    <AppContainer>
      <div class="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
        <NuxtLink to="/utilidades" class="text-sm font-medium text-[var(--lainez-blue)]">Volver a Utilidades</NuxtLink>
        <h1 class="mt-4 text-2xl font-semibold sm:text-3xl">Validar recibo</h1>
        <form class="mt-6 space-y-4" @submit.prevent="navigateTo('/surti/qr/' + encodeURIComponent(codigo.trim()))">
          <label class="block text-sm font-medium" for="qr">Código debajo del QR</label>
          <input id="qr" v-model.trim="codigo" required pattern="[A-Za-z0-9_\-]{15}" maxlength="15" autocomplete="off" autocapitalize="off" spellcheck="false" class="block min-h-12 w-full rounded-xl border border-gray-300 px-3">
          <UButton type="submit" size="lg" label="Validar recibo" />
        </form>
      </div>
    </AppContainer>
  </section>
</template>
