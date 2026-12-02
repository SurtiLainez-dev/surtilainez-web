<script setup lang="ts">
import type { LocationQueryRaw } from 'vue-router'
import type { CatalogoRespuesta } from '~/types/catalog'

const props = defineProps<{ familia?: string; subcategoria?: string }>()
const route = useRoute()
const filtroAbierto = ref(false)
const opcionesOrden = [
  { id: '', nombre: 'Más recientes' },
  { id: 'precio-asc', nombre: 'Menor precio' },
  { id: 'precio-desc', nombre: 'Mayor precio' },
  { id: 'nombre', nombre: 'Nombre de A a Z' },
]

function texto(valor: unknown) {
  return typeof valor === 'string' ? valor : ''
}
const marcasUrl = computed(() => [route.query.marca].flat().filter((id): id is string => typeof id === 'string'))
const filtros = reactive({ buscar: '', desde: '', hasta: '', marcas: [] as string[] })
const errorFiltro = ref('')
watch(() => route.query, () => {
  filtros.buscar = texto(route.query.buscar)
  filtros.desde = texto(route.query.desde)
  filtros.hasta = texto(route.query.hasta)
  filtros.marcas = [...marcasUrl.value]
  errorFiltro.value = ''
}, { immediate: true })

const enLista = computed(() => route.query.vista === 'lista')
const orden = computed(() => opcionesOrden.find(opcion => opcion.id === route.query.orden)?.id || '')
const queryApi = computed(() => ({
  familia: props.familia, subcategoria: props.subcategoria,
  buscar: texto(route.query.buscar) || undefined, desde: texto(route.query.desde) || undefined,
  hasta: texto(route.query.hasta) || undefined, marca: marcasUrl.value,
  orden: orden.value || undefined, pagina: texto(route.query.pagina) || undefined,
}))
const { data, error, status, refresh } = await useFetch<CatalogoRespuesta>('/api/catalog', { query: queryApi })
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Categoría no encontrada', fatal: true })
const titulo = computed(() => data.value?.subcategoria?.nombre || data.value?.familia?.nombre || 'Catálogo')
useSeoMeta({ title: titulo, description: () => 'Explora los artículos de Surtidora Laínez' + (props.familia ? ' en ' + titulo.value : '') + '.' })

function destino(cambios: LocationQueryRaw) {
  return {
    path: route.path,
    query: {
      buscar: route.query.buscar, desde: route.query.desde, hasta: route.query.hasta,
      marca: route.query.marca, orden: route.query.orden, vista: route.query.vista, pagina: route.query.pagina,
      ...cambios,
    },
  }
}

function aplicar() {
  if (filtros.desde && filtros.hasta && Number(filtros.desde) > Number(filtros.hasta)) {
    errorFiltro.value = 'El precio desde debe ser menor o igual al precio hasta.'
    return
  }
  errorFiltro.value = ''
  filtroAbierto.value = false
  return navigateTo(destino({
    buscar: filtros.buscar.trim() || undefined,
    desde: filtros.desde || undefined,
    hasta: filtros.hasta || undefined,
    marca: filtros.marcas.length ? filtros.marcas : undefined,
    pagina: undefined,
  }))
}

function cambiarOrden(event: Event) {
  const valor = (event.target as HTMLSelectElement).value
  return navigateTo(destino({ orden: valor || undefined, pagina: undefined }))
}
const limpiar = computed(() => destino({ buscar: undefined, desde: undefined, hasta: undefined, marca: undefined, pagina: undefined }))
</script>

<template>
  <section class="min-h-[65vh] bg-[var(--lainez-background)] py-7 sm:py-12">
    <AppContainer>
      <nav aria-label="Ruta del catálogo" class="mb-4 flex flex-wrap items-center gap-2 text-sm text-gray-600">
        <NuxtLink to="/" class="hover:underline">Inicio</NuxtLink><span aria-hidden="true">/</span>
        <NuxtLink v-if="familia" to="/categorias" class="hover:underline">Categorías</NuxtLink>
        <span v-if="familia" aria-hidden="true">/</span>
        <template v-if="data?.subcategoria && data.familia">
          <NuxtLink :to="'/categorias/' + data.familia.codigo" class="hover:underline">{{ data.familia.nombre }}</NuxtLink>
          <span aria-hidden="true">/</span>
        </template>
        <span aria-current="page">{{ titulo }}</span>
      </nav>
      <h1 class="break-words text-3xl font-bold tracking-tight text-[var(--lainez-navy)] sm:text-5xl">{{ titulo }}</h1>

      <div class="mt-6 grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)] xl:gap-8">
        <aside class="min-w-0">
          <button type="button" :aria-expanded="filtroAbierto" aria-controls="filtros-catalogo" class="mb-3 inline-flex min-h-11 w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-4 font-semibold lg:hidden" @click="filtroAbierto = !filtroAbierto">
            <span class="flex items-center gap-2"><UIcon name="i-lucide-sliders-horizontal" class="size-4" /> Filtros</span>
            <UIcon :name="filtroAbierto ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="size-4" />
          </button>
          <form id="filtros-catalogo" class="space-y-5 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 lg:block" :class="filtroAbierto ? 'block' : 'hidden'" @submit.prevent="aplicar">
            <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <h2 class="font-bold">Filtros</h2>
              <NuxtLink :to="limpiar" class="py-2 text-sm font-medium text-[var(--lainez-blue)] hover:underline">Limpiar filtros</NuxtLink>
            </div>

            <label class="block text-sm font-medium">
              Buscar artículos
              <input v-model="filtros.buscar" type="search" maxlength="100" placeholder="Nombre, modelo o marca" class="mt-2 min-h-11 w-full rounded-lg border border-gray-300 px-3 text-base">
            </label>
            <fieldset class="border-t border-gray-100 pt-4">
              <legend class="text-sm font-semibold">Precio (L)</legend>
              <div class="grid grid-cols-2 gap-2">
                <label class="min-w-0 text-xs font-medium">Desde
                  <input :value="filtros.desde" type="number" inputmode="decimal" min="0" max="999999999.99" step="0.01" class="mt-1 min-h-11 w-full min-w-0 rounded-lg border border-gray-300 px-2 text-base" @input="filtros.desde = ($event.target as HTMLInputElement).value">
                </label>
                <label class="min-w-0 text-xs font-medium">Hasta
                  <input :value="filtros.hasta" type="number" inputmode="decimal" min="0" max="999999999.99" step="0.01" class="mt-1 min-h-11 w-full min-w-0 rounded-lg border border-gray-300 px-2 text-base" @input="filtros.hasta = ($event.target as HTMLInputElement).value">
                </label>
              </div>
            </fieldset>
            <fieldset v-if="data?.marcas.length" class="border-t border-gray-100 pt-3">
              <legend class="text-sm font-semibold">Marca</legend>
              <div class="max-h-56 overflow-y-auto">
                <label v-for="marca in data.marcas" :key="marca.id" class="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
                  <input v-model="filtros.marcas" type="checkbox" :value="marca.id" class="size-4 shrink-0 accent-blue-700">
                  <span class="min-w-0 flex-1 break-words">{{ marca.nombre }}</span>
                  <span class="text-xs text-gray-600">{{ marca.cantidad }}</span>
                </label>
              </div>
            </fieldset>

            <p v-if="errorFiltro" role="alert" class="text-sm text-red-700">{{ errorFiltro }}</p>
            <UButton type="submit" label="Aplicar filtros" size="lg" class="w-full justify-center" />
          </form>
          <NuxtLink to="/categorias" class="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--lainez-blue)] hover:underline">Ver categorías →</NuxtLink>
        </aside>

        <div class="min-w-0">
          <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p class="text-sm text-gray-700" aria-live="polite">
              {{ status === 'pending' ? 'Cargando artículos…' : data?.total === 1 ? '1 artículo encontrado' : data ? data.total + ' artículos encontrados' : '' }}
            </p>
            <div class="flex min-w-0 flex-wrap items-center gap-2">
              <label class="flex min-w-0 items-center gap-2 text-sm font-medium">Ordenar
                <select :value="orden" class="min-h-11 rounded-lg border border-gray-300 bg-white px-2 text-sm" @change="cambiarOrden">
                  <option v-for="opcion in opcionesOrden" :key="opcion.id" :value="opcion.id">{{ opcion.nombre }}</option>
                </select>
              </label>
              <div class="inline-flex rounded-lg border border-gray-300 bg-white p-0.5" role="group" aria-label="Vista de artículos">
                <NuxtLink :to="destino({ vista: undefined })" :aria-current="!enLista ? 'true' : undefined" aria-label="Ver en cuadrícula" title="Cuadrícula" class="grid size-10 place-items-center rounded-md" :class="!enLista ? 'bg-[var(--lainez-blue)] text-white' : 'text-gray-600'">
                  <UIcon name="i-lucide-grid-2x2" class="size-5" />
                </NuxtLink>
                <NuxtLink :to="destino({ vista: 'lista' })" :aria-current="enLista ? 'true' : undefined" aria-label="Ver en lista" title="Lista" class="grid size-10 place-items-center rounded-md" :class="enLista ? 'bg-[var(--lainez-blue)] text-white' : 'text-gray-600'">
                  <UIcon name="i-lucide-list" class="size-5" />
                </NuxtLink>
              </div>
            </div>
          </div>

          <div v-if="status === 'error'" role="alert" class="space-y-3 rounded-2xl border border-gray-200 bg-white p-5">
            <p>{{ error?.statusCode === 400 ? 'Revisa el rango de precios de los filtros.' : 'No pudimos cargar los artículos.' }}</p>
            <UButton v-if="error?.statusCode !== 400" label="Reintentar" @click="refresh()" />
            <UButton v-else :to="limpiar" label="Limpiar filtros" />
          </div>
          <div v-else-if="status === 'pending' && !data" class="space-y-3" aria-hidden="true">
            <div v-for="n in 3" :key="n" class="h-24 animate-pulse rounded-xl bg-gray-200" />
          </div>
          <div v-else-if="!data?.data.length" class="space-y-3 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
            <h2 class="font-semibold">No encontramos artículos</h2>
            <p class="text-sm text-gray-600">Prueba con otros filtros o explora otra categoría.</p>
            <UButton :to="limpiar" variant="outline" label="Limpiar filtros" />
          </div>
          <template v-else>
            <div class="grid gap-3 sm:gap-4" :class="enLista ? 'grid-cols-1' : 'grid-cols-2 xl:grid-cols-3'" :aria-busy="status === 'pending'">
              <ProductCard v-for="articulo in data.data" :key="articulo.slug" :articulo="articulo" :lista="enLista" :catalogo="route.fullPath" />
            </div>
            <nav v-if="data.paginas > 1" aria-label="Páginas del catálogo" class="mt-6 flex flex-wrap items-center justify-center gap-3">
              <UButton v-if="data.pagina > 1" :to="destino({ pagina: data.pagina > 2 ? data.pagina - 1 : undefined })" variant="outline" label="Anterior" />
              <span class="text-sm text-gray-700">Página {{ data.pagina }} de {{ data.paginas }}</span>
              <UButton v-if="data.pagina < data.paginas" :to="destino({ pagina: data.pagina + 1 })" variant="outline" label="Siguiente" />
            </nav>
          </template>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
