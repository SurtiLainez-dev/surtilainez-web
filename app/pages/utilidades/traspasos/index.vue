<script setup lang="ts">
useSeoMeta({ title: 'Consultar traspaso de motocicleta', robots: 'noindex, nofollow' })
useHead({ meta: [{ name: 'referrer', content: 'no-referrer' }] })

type Moto = { serie: string; modelo: string | null; color: string | null; chasis: string | null }
const documento = ref('')
const recibo = ref('')
const acceso = ref('')
const motos = ref<Moto[]>([])
const seleccion = ref('')
const ocupado = ref(false)
const error = ref('')

async function consultar() {
  if (ocupado.value) return
  ocupado.value = true
  error.value = ''
  try {
    if (!acceso.value) {
      const datos = await $fetch<{ acceso: string; motos: Moto[] }>('/api/web/traspasos/acceso', {
        method: 'POST', body: { documento: documento.value, recibo: recibo.value },
      })
      acceso.value = datos.acceso
      motos.value = datos.motos
      recibo.value = ''
      if (motos.value.length === 1) seleccion.value = motos.value[0]!.serie
    } else if (seleccion.value) {
      const { enlace } = await $fetch<{ enlace: string }>('/api/web/traspasos/elegir', {
        method: 'POST', body: { acceso: acceso.value, serie: seleccion.value },
      })
      await navigateTo(enlace)
    }
  } catch (causa) {
    const codigo = (causa as { statusCode?: number; data?: { statusCode?: number } }).data?.statusCode
      ?? (causa as { statusCode?: number }).statusCode
    error.value = codigo === 404 ? 'Todavía no hay un traspaso iniciado para esta motocicleta.'
      : codigo === 403 ? 'No pudimos verificar el acceso. Revisa el documento y el código del recibo, o vuelve a iniciar la consulta.'
        : 'No pudimos completar la consulta. Inténtalo nuevamente.'
  } finally {
    ocupado.value = false
  }
}

function reiniciar() {
  acceso.value = ''
  documento.value = ''
  seleccion.value = ''
  motos.value = []
  error.value = ''
}
</script>

<template>
  <section class="bg-[var(--lainez-background)] py-10 sm:py-16">
    <AppContainer>
      <div class="mx-auto max-w-3xl space-y-6">
        <NuxtLink to="/utilidades" class="inline-flex items-center gap-2 text-sm font-semibold text-[var(--lainez-blue)]">
          <UIcon name="i-lucide-arrow-left" /> Utilidades
        </NuxtLink>
        <header class="rounded-3xl bg-[#123755] px-6 py-8 text-white sm:px-9">
          <UIcon name="i-lucide-route" class="mb-3 size-8 text-sky-200" />
          <h1 class="text-3xl font-bold sm:text-4xl">Consulta tu traspaso</h1>
          <p class="mt-2 max-w-xl text-sm text-sky-100 sm:text-base">Elige tu motocicleta para revisar en qué etapa está el trámite.</p>
        </header>
        <form class="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" @submit.prevent="consultar">
          <template v-if="!acceso">
            <label class="block space-y-2">
              <span class="block font-semibold">Identidad o RTN</span>
              <input v-model.trim="documento" inputmode="numeric" maxlength="20" required
                class="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Identidad de 13 dígitos o RTN de 14">
            </label>
            <label class="block space-y-2">
              <span class="block font-semibold">Código de verificación del recibo</span>
              <input v-model.trim="recibo" maxlength="160" required autocomplete="off" spellcheck="false"
                class="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Código de 15 caracteres o enlace del QR">
            </label>
            <p class="text-sm text-slate-600">También puedes obtener el enlace por WhatsApp. Elige la opción <strong>6. Consultar el estado de un traspaso</strong> desde tu número registrado.</p>
          </template>
          <fieldset v-else class="space-y-3">
            <legend class="mb-3 text-lg font-semibold">Selecciona una motocicleta</legend>
            <p v-if="!motos.length" class="text-sm text-slate-600">No encontramos motocicletas asociadas a tu documento.</p>
            <label v-for="moto in motos" :key="moto.serie"
              class="flex cursor-pointer items-center gap-4 rounded-2xl border p-4"
              :class="seleccion === moto.serie ? 'border-sky-600 bg-sky-50' : 'border-slate-200'">
              <input v-model="seleccion" type="radio" name="motocicleta" :value="moto.serie">
              <span class="min-w-0">
                <strong class="block">{{ moto.modelo || 'Motocicleta' }}</strong>
                <span class="block break-words text-sm text-slate-600">{{ moto.color || 'Sin color registrado' }} · Chasis {{ moto.chasis || 'sin registrar' }}</span>
              </span>
            </label>
          </fieldset>
          <p v-if="error" role="alert" class="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{{ error }}</p>
          <div class="flex flex-wrap gap-3">
            <button type="submit" :disabled="ocupado || (!!acceso && !seleccion)"
              class="rounded-xl bg-[#075787] px-5 py-3 font-semibold text-white disabled:opacity-50">
              {{ ocupado ? 'Consultando…' : acceso ? 'Consultar traspaso' : 'Ver mis motocicletas' }}
            </button>
            <button v-if="acceso" type="button" :disabled="ocupado" class="px-4 py-3 font-semibold text-sky-800" @click="reiniciar">Iniciar otra consulta</button>
          </div>
        </form>
      </div>
    </AppContainer>
  </section>
</template>
