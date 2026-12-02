<script setup lang="ts">
interface Articulo {
  id: string
  nombre: string
  marca: string | null
  modelo: string | null
  color: string | null
  serie_fabricante: string | null
  cantidad: number
}
interface Cuenta { id: string; codigo: string; articulos: Articulo[] }
interface Archivo {
  id: number
  file: File
  progreso: number
  parteBytes: number
  siguienteParte: number
  subida?: string
  evidencia?: string
  error?: string
}
interface Resumen { codigo: string; cuenta: string; articulo: string; problema: string; archivos: { nombre: string }[] }

useSeoMeta({ title: 'Nueva ficha de garantía' })
const captcha = useGarantiaCaptcha()
const pasos = ['Identificación', 'Cuenta', 'Artículo', 'Problema', 'Evidencia']
const paso = ref(0)
const tituloPaso = ref<HTMLElement>()
const identidad = ref('')
const nacimiento = ref('')
const sesion = ref('')
const cuentas = ref<Cuenta[]>([])
const cuentaId = ref('')
const articuloId = ref('')
const problema = ref('')
const archivos = ref<Archivo[]>([])
const resumen = ref<Resumen>()
const error = ref('')
const ocupado = ref(false)
let archivoId = 0
const cuenta = computed(() => cuentas.value.find(item => item.id === cuentaId.value))
const headers = computed(() => ({ 'x-garantia-sesion': sesion.value }))
const api = '/api/web/garantias'
const hoy = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Tegucigalpa' })

watch(cuentaId, () => { articuloId.value = '' })
watch(paso, async () => {
  error.value = ''
  await nextTick()
  tituloPaso.value?.focus()
})

function mensaje(causa: unknown, fallback: string) {
  const detalle = (causa as { data?: { message?: unknown } })?.data?.message
  return typeof detalle === 'string' && detalle !== 'Internal server error' ? detalle : fallback
}

async function consultar() {
  ocupado.value = true
  error.value = ''
  try {
    const result = await $fetch<{ sesion: string; cuentas: Cuenta[] }>(api + '/consulta', {
      method: 'POST',
      body: { identidad: identidad.value, nacimiento: nacimiento.value, captcha: await captcha() },
    })
    sesion.value = result.sesion
    archivos.value = []
    cuentas.value = result.cuentas
    cuentaId.value = ''
    articuloId.value = ''
    paso.value = 1
  } catch (causa) {
    error.value = mensaje(causa, 'No pudimos completar la consulta. Intenta nuevamente.')
  } finally {
    ocupado.value = false
  }
}

function adjuntar(event: Event) {
  const input = event.target as HTMLInputElement
  error.value = ''
  for (const file of Array.from(input.files ?? [])) {
    if (archivos.value.length >= 5) {
      error.value = 'Puedes adjuntar hasta 5 archivos.'
      break
    }
    const max = file.type.startsWith('video/') ? 200 : 15
    if (!/^(image\/(jpeg|png|webp)|video\/(mp4|quicktime|webm))$/.test(file.type)
        || !file.size || file.size > max * 1024 * 1024 || file.name.length > 255) {
      error.value = 'Revisa el formato y el tamaño de los archivos seleccionados.'
      continue
    }
    archivos.value.push({ id: ++archivoId, file, progreso: 0, parteBytes: 0, siguienteParte: 1 })
  }
  input.value = ''
}

function subirParte(parte: Blob, numero: number, subida: string, progreso: (bytes: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', api + '/evidencia/parte/' + numero)
    xhr.timeout = 120_000
    xhr.setRequestHeader('x-garantia-sesion', sesion.value)
    xhr.setRequestHeader('x-garantia-subida', subida)
    xhr.upload.onprogress = event => {
      if (event.lengthComputable) progreso(parte.size * event.loaded / event.total)
    }
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve()
      else reject(new Error('La parte no pudo confirmarse.'))
    }
    xhr.onerror = xhr.ontimeout = () => reject(new Error('La conexión se interrumpió.'))
    const data = new FormData()
    data.append('archivo', parte, 'parte')
    xhr.send(data)
  })
}

async function cargarArchivo(archivo: Archivo) {
  if (!archivo.subida) {
    const inicio = await $fetch<{ subida: string; parteBytes: number }>(api + '/evidencia', {
      method: 'POST',
      headers: headers.value,
      body: { nombre: archivo.file.name, mime: archivo.file.type, size: archivo.file.size },
    })
    archivo.subida = inicio.subida
    archivo.parteBytes = inicio.parteBytes
  }
  const subida = archivo.subida
  const total = Math.ceil(archivo.file.size / archivo.parteBytes)
  while (archivo.siguienteParte <= total) {
    const numero = archivo.siguienteParte
    const inicio = (numero - 1) * archivo.parteBytes
    const parte = archivo.file.slice(inicio, inicio + archivo.parteBytes)
    await subirParte(parte, numero, subida, bytes => {
      archivo.progreso = Math.min(99, Math.floor(100 * (inicio + bytes) / archivo.file.size))
    })
    archivo.siguienteParte++
  }
  const resultado = await $fetch<{ evidencia: string }>(api + '/evidencia/completar', {
    method: 'POST',
    headers: { ...headers.value, 'x-garantia-subida': subida },
  })
  archivo.evidencia = resultado.evidencia
  archivo.progreso = 100
}

async function enviar() {
  if (ocupado.value || !archivos.value.length) return
  ocupado.value = true
  error.value = ''
  try {
    const evidencias: string[] = []
    for (const archivo of archivos.value) {
      archivo.error = undefined
      try {
        if (!archivo.evidencia) await cargarArchivo(archivo)
        if (!archivo.evidencia) throw new Error('El archivo no fue confirmado.')
        evidencias.push(archivo.evidencia)
      } catch (causa) {
        archivo.error = mensaje(causa, 'No se pudo confirmar el archivo.')
        error.value = 'El envío se detuvo. Puedes reintentar desde este paso.'
        return
      }
    }
    resumen.value = await $fetch<Resumen>(api + '/fichas', {
      method: 'POST',
      headers: headers.value,
      body: { cuenta: cuentaId.value, articulo: articuloId.value, problema: problema.value, evidencias },
    })
    identidad.value = ''
    nacimiento.value = ''
    sesion.value = ''
    cuentas.value = []
    archivos.value = []
    await nextTick()
    tituloPaso.value?.focus()
  } catch (causa) {
    error.value = mensaje(causa, 'No se pudo registrar la ficha. Intenta nuevamente.')
  } finally {
    ocupado.value = false
  }
}
</script>

<template>
  <section class="min-h-[70vh] bg-[var(--lainez-background)] py-6 sm:py-12">
    <AppContainer>
      <div class="mx-auto max-w-3xl">
        <NuxtLink to="/utilidades" class="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--lainez-blue)]">
          <UIcon name="i-lucide-arrow-left" class="size-4" /> Utilidades
        </NuxtLink>
        <h1 class="mb-5 text-2xl font-semibold tracking-tight sm:mb-7 sm:text-4xl">Nueva ficha de garantía</h1>

        <div class="rounded-2xl border border-gray-200 bg-white p-4 sm:p-8">
          <div v-if="resumen" class="space-y-5">
            <div class="rounded-xl bg-green-50 p-4 text-green-900" role="status">
              <h2 ref="tituloPaso" tabindex="-1" class="text-xl font-semibold">Ficha recibida</h2>
              <p class="mt-1">Procesaremos tu ficha en 1 a 2 días hábiles y nos comunicaremos contigo.</p>
            </div>
            <dl class="space-y-4 break-words">
              <div><dt class="text-sm text-gray-600">Número de ficha</dt><dd class="font-mono text-lg font-semibold">{{ resumen.codigo }}</dd></div>
              <div><dt class="text-sm text-gray-600">Cuenta</dt><dd>{{ resumen.cuenta }}</dd></div>
              <div><dt class="text-sm text-gray-600">Artículo</dt><dd>{{ resumen.articulo }}</dd></div>
              <div><dt class="text-sm text-gray-600">Problema reportado</dt><dd class="whitespace-pre-wrap">{{ resumen.problema }}</dd></div>
              <div><dt class="text-sm text-gray-600">Evidencia recibida</dt><dd><ul class="list-disc pl-5"><li v-for="(item, index) in resumen.archivos" :key="index">{{ item.nombre }}</li></ul></dd></div>
            </dl>
          </div>
          <template v-else>
            <ol class="grid grid-cols-5 gap-1" aria-label="Pasos de la solicitud">
              <li v-for="(nombre, index) in pasos" :key="nombre" :aria-current="index === paso ? 'step' : undefined" class="min-w-0 text-center">
                <div class="h-1.5 rounded-full" :class="index <= paso ? 'bg-[var(--lainez-blue)]' : 'bg-gray-200'" />
                <span class="mt-2 hidden text-xs sm:block" :class="index === paso ? 'font-semibold text-[var(--lainez-blue)]' : 'text-gray-600'">{{ nombre }}</span>
              </li>
            </ol>
            <p class="mt-5 text-sm text-gray-600">Paso {{ paso + 1 }} de {{ pasos.length }}</p>
            <h2 ref="tituloPaso" tabindex="-1" class="mb-4 text-xl font-semibold sm:text-2xl">{{ pasos[paso] }}</h2>
            <p v-if="error" role="alert" class="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{{ error }}</p>

            <form v-if="paso === 0" class="space-y-4" @submit.prevent="consultar">
              <p class="text-sm text-gray-600">Ingresa los datos del titular de la cuenta.</p>
              <div class="grid gap-4 sm:grid-cols-2">
                <label class="block min-w-0 text-sm font-medium">
                  Número de identidad
                  <input v-model.trim="identidad" required inputmode="numeric" autocomplete="off" maxlength="19" class="mt-1 block min-h-12 w-full rounded-xl border border-gray-300 px-3 text-base">
                </label>
                <label class="block min-w-0 text-sm font-medium">
                  Fecha de nacimiento
                  <input v-model="nacimiento" required type="date" autocomplete="bday" :max="hoy" class="mt-1 block min-h-12 w-full min-w-0 rounded-xl border border-gray-300 px-3 text-base">
                </label>
              </div>
              <UButton type="submit" size="lg" class="w-full justify-center sm:w-auto" :loading="ocupado" label="Consultar cuentas" />
            </form>

            <div v-else-if="paso === 1" class="space-y-3">
              <p v-if="!cuentas.length" class="text-gray-600">No encontramos cuentas con artículos asociados.</p>
              <label v-for="item in cuentas" :key="item.id" class="flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border border-gray-200 p-3 has-checked:border-blue-600 has-checked:bg-blue-50">
                <input v-model="cuentaId" type="radio" :value="item.id" name="cuenta" class="mt-1 size-4 shrink-0 accent-blue-700">
                <span class="min-w-0 break-words">
                  <strong class="block">Cuenta {{ item.codigo }}</strong>
                  <span class="block text-sm text-gray-600">{{ item.articulos.map(a => a.nombre).join(', ') }}</span>
                </span>
              </label>
            </div>
            <div v-else-if="paso === 2" class="space-y-3">
              <label v-for="item in cuenta?.articulos" :key="item.id" class="flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border border-gray-200 p-3 has-checked:border-blue-600 has-checked:bg-blue-50">
                <input v-model="articuloId" type="radio" :value="item.id" name="articulo" class="mt-1 size-4 shrink-0 accent-blue-700">
                <span class="min-w-0 break-words">
                  <strong class="block">{{ item.nombre }}</strong>
                  <span class="mt-1 grid gap-x-6 gap-y-1 text-sm text-gray-600 sm:grid-cols-2">
                    <span>Marca <span class="font-medium text-gray-900">{{ item.marca || 'Sin registrar' }}</span></span>
                    <span>Modelo <span class="font-medium text-gray-900">{{ item.modelo || 'Sin registrar' }}</span></span>
                    <span>Color <span class="font-medium text-gray-900">{{ item.color || 'Sin registrar' }}</span></span>
                    <span>Serie del fabricante <span class="font-medium text-gray-900">{{ item.serie_fabricante || 'Sin registrar' }}</span></span>
                  </span>
                </span>
              </label>
            </div>
            <div v-else-if="paso === 3">
              <label for="problema" class="text-sm font-medium">¿Qué problema presenta el artículo?</label>
              <textarea id="problema" v-model="problema" rows="5" maxlength="400" class="mt-2 block w-full rounded-xl border border-gray-300 p-3" placeholder="Describe qué ocurre y desde cuándo." />
              <p class="mt-1 text-right text-sm text-gray-600">{{ problema.length }}/400</p>
            </div>
            <div v-else class="space-y-4">
              <p class="text-sm text-gray-600">Adjunta hasta 5 fotos o videos. JPG, PNG y WebP hasta 15 MB. MP4, MOV y WebM hasta 200 MB.</p>
              <label class="block text-sm font-medium">
                Seleccionar archivos
                <input type="file" multiple accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime,video/webm" :disabled="ocupado" class="mt-2 block w-full text-sm file:mr-2 file:min-h-11 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:font-medium file:text-blue-800" @change="adjuntar">
              </label>
              <ul class="space-y-3">
                <li v-for="item in archivos" :key="item.id" class="rounded-xl border border-gray-200 p-3">
                  <div class="flex items-start justify-between gap-3">
                    <span class="min-w-0 break-all text-sm font-medium">{{ item.file.name }}</span>
                    <UButton v-if="!item.evidencia && !ocupado" color="neutral" variant="ghost" icon="i-lucide-x" :aria-label="'Quitar ' + item.file.name" @click="archivos = archivos.filter(a => a.id !== item.id)" />
                  </div>
                  <progress :value="item.progreso" max="100" :aria-label="'Progreso de ' + item.file.name" class="mt-2 h-2 w-full accent-blue-700" />
                  <p v-if="item.evidencia" class="text-sm font-medium text-green-700" role="status">Archivo recibido</p>
                  <p v-else-if="item.error" class="text-sm text-red-800" role="alert">{{ item.error }}</p>
                  <p v-else class="text-sm text-gray-600">{{ item.progreso }} %</p>
                </li>
              </ul>
            </div>

            <div v-if="paso > 0" class="mt-6 flex flex-wrap justify-between gap-3 border-t border-gray-100 pt-4">
              <UButton variant="outline" color="neutral" size="lg" label="Atrás" :disabled="ocupado" @click="paso--" />
              <UButton v-if="paso < 4" size="lg" label="Siguiente"
                :disabled="(paso === 1 && !cuentaId) || (paso === 2 && !articuloId) || (paso === 3 && !problema.trim())"
                @click="paso++" />
              <UButton v-else size="lg" :label="ocupado ? 'Enviando ficha…' : 'Enviar ficha'" :loading="ocupado"
                :disabled="ocupado || !archivos.length" @click="enviar" />
            </div>
          </template>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
