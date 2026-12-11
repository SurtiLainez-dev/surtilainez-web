<script setup lang="ts">
useSeoMeta({ title: 'Seguimiento de traspaso', robots: 'noindex, nofollow' })
useHead({ meta: [{ name: 'referrer', content: 'no-referrer' }] })

type Expediente = { codigo: string; actualizado: string; estado: string; etapas: string[]; indice: number; detenido: boolean; restantes: number | null }
const route = useRoute()
const expedientes = ref<Expediente[]>([])
const cargando = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const resultado = await $fetch<{ expedientes: Expediente[] }>('/api/web/traspasos/detalle', {
      method: 'POST', body: { slug: route.params.slug, serie: route.params.serie, acceso: location.hash.slice(1) },
    })
    expedientes.value = resultado.expedientes
  } catch (causa) {
    const codigo = (causa as { statusCode?: number; data?: { statusCode?: number } }).data?.statusCode
      ?? (causa as { statusCode?: number }).statusCode
    error.value = codigo === 404 ? 'Todavía no hay un traspaso iniciado para esta motocicleta.'
      : codigo === 403 ? 'Este enlace venció o no es válido. Inicia otra consulta.'
        : 'No pudimos cargar el seguimiento. Inténtalo nuevamente.'
  } finally {
    cargando.value = false
  }
})
</script>

<template>
  <section class="bg-[var(--lainez-background)] py-10 sm:py-16">
    <AppContainer>
      <div class="mx-auto max-w-3xl space-y-6">
        <NuxtLink to="/utilidades/traspasos" class="inline-flex items-center gap-2 text-sm font-semibold text-[var(--lainez-blue)]">
          <UIcon name="i-lucide-arrow-left" /> Consultar otra motocicleta
        </NuxtLink>
        <h1 class="text-3xl font-bold sm:text-4xl">Seguimiento de traspaso</h1>
        <p v-if="cargando" role="status">Verificando el enlace…</p>
        <p v-else-if="error" role="alert" class="rounded-xl bg-red-50 px-4 py-3 text-red-800">{{ error }}</p>
        <article v-for="caso in expedientes" :key="caso.codigo" class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <header class="bg-[#123755] p-6 text-white sm:px-8">
            <p class="text-sm font-medium text-sky-100">{{ caso.codigo }}</p>
            <h2 class="mt-2 text-2xl font-semibold">{{ caso.estado }}</h2>
            <p v-if="caso.actualizado" class="mt-2 text-sm text-sky-100">Actualizado el {{ caso.actualizado.split('-').reverse().join('/') }}</p>
          </header>
          <div class="p-6 sm:px-8">
            <p v-if="caso.detenido" class="mb-5 rounded-xl bg-amber-50 p-3 text-sm font-medium text-amber-900">El expediente está pendiente de revisión.</p>
            <p v-else-if="caso.restantes !== null" class="mb-5 text-sm font-medium text-slate-600">
              {{ caso.restantes === 0 ? 'Trámite finalizado' : caso.restantes === 1 ? 'Falta 1 etapa' : `Faltan ${caso.restantes} etapas` }}
            </p>
            <ol class="space-y-0">
              <li v-for="(etapa, indice) in caso.etapas" :key="etapa" class="flex items-start gap-3 border-b border-slate-100 py-3 last:border-0"
                :aria-current="indice === caso.indice ? 'step' : undefined"
                :class="indice === caso.indice ? 'font-bold text-sky-900' : 'text-slate-600'">
                <UIcon class="size-5 shrink-0" :class="indice < caso.indice ? 'text-emerald-700' : ''"
                  :name="indice < caso.indice ? 'i-lucide-circle-check' : indice === caso.indice ? 'i-lucide-circle-dot' : 'i-lucide-circle'" />
                {{ etapa }}
              </li>
            </ol>
          </div>
        </article>
      </div>
    </AppContainer>
  </section>
</template>
