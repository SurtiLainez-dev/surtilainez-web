<script setup lang="ts">
definePageMeta({ key: route => route.path, alias: ['/herramientas/clientes/direcciones/capturar/:token'] })
useSeoMeta({ title: 'Compartir ubicación | Surtidora Laínez', robots: 'noindex, nofollow' })
useHead({ meta: [{ name: 'referrer', content: 'no-referrer' }] })

type Validacion = { ok: true; expires_at: string | null }
const token = String(useRoute().params.token ?? '')
const ruta = '/api/web/dir-token/' + encodeURIComponent(token)
const estado = ref<'validando' | 'listo' | 'guardando' | 'guardado' | 'invalido' | 'error'>('validando')
const mensaje = ref('')
const expiracion = ref('')

function errorApi(error: unknown, alternativa: string) {
  const respuesta = error as { status?: number; statusCode?: number; data?: { msg?: string } }
  const status = respuesta?.statusCode ?? respuesta?.status
  if (status === 404 || status === 409 || status === 410) {
    estado.value = 'invalido'
    mensaje.value = respuesta.data?.msg || (status === 409 ? 'Este enlace ya fue utilizado.' : status === 410 ? 'Este enlace venció.' : 'El enlace no es válido.')
    return
  }
  estado.value = 'error'
  mensaje.value = respuesta?.data?.msg || alternativa
}

async function validar() {
  if (!/^[A-Za-z0-9]{30}$/.test(token)) {
    estado.value = 'invalido'
    mensaje.value = 'El enlace no es válido.'
    return
  }
  estado.value = 'validando'
  mensaje.value = ''
  try {
    const resultado = await $fetch<Validacion>(ruta, { retry: false })
    expiracion.value = resultado.expires_at ?? ''
    estado.value = 'listo'
  } catch (error) {
    errorApi(error, 'No se pudo validar el enlace. Intenta nuevamente.')
  }
}

async function compartir() {
  if (estado.value !== 'listo') return
  mensaje.value = ''
  if (!navigator.geolocation) {
    mensaje.value = 'Este navegador no puede obtener tu ubicación. Abre el enlace en un navegador compatible.'
    return
  }
  estado.value = 'guardando'
  try {
    const posicion = await new Promise<GeolocationPosition>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 })
    })
    await $fetch(ruta + '/capturar', {
      method: 'POST',
      body: { lat: posicion.coords.latitude, lng: posicion.coords.longitude },
      retry: false,
    })
    estado.value = 'guardado'
  } catch (error) {
    if (typeof (error as GeolocationPositionError)?.code === 'number') {
      const codigo = (error as GeolocationPositionError).code
      mensaje.value = codigo === 1 ? 'Permite el acceso a tu ubicación en el navegador e intenta nuevamente.'
        : codigo === 3 ? 'La ubicación tardó demasiado. Intenta nuevamente.'
          : 'No se pudo obtener tu ubicación. Comprueba que la ubicación de tu dispositivo esté activada.'
      estado.value = 'listo'
    } else {
      errorApi(error, 'No pudimos confirmar que la ubicación se guardó. Vuelve a validar el enlace.')
    }
  }
}

onMounted(validar)
</script>

<template>
  <section class="bg-[var(--lainez-background)] py-10 sm:py-20">
    <AppContainer>
      <div class="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-9">
        <div class="mb-4 grid size-12 place-items-center rounded-xl bg-blue-50 text-[var(--lainez-blue)]">
          <UIcon :name="estado === 'guardado' ? 'i-lucide-circle-check' : 'i-lucide-map-pin'" class="size-6" />
        </div>
        <h1 class="text-2xl font-semibold text-gray-950 sm:text-3xl">Compartir ubicación</h1>
        <p v-if="estado === 'validando'" class="mt-4 text-gray-600" role="status">Validando el enlace…</p>
        <div v-else-if="estado === 'guardado'" class="mt-4 rounded-lg bg-green-50 p-4 text-green-800" role="status">
          Tu ubicación se guardó correctamente. Ya puedes cerrar esta página.
        </div>
        <template v-else>
          <p v-if="mensaje" class="mt-4 rounded-lg bg-red-50 p-3 text-red-800" role="alert">{{ mensaje }}</p>
          <template v-if="estado === 'listo' || estado === 'guardando'">
            <p class="mt-4 text-gray-600">Permite el acceso a tu ubicación para guardarla en tu dirección de Surtidora Laínez.</p>
            <UButton class="mt-5 w-full justify-center sm:w-auto" size="lg" icon="i-lucide-locate-fixed"
              :loading="estado === 'guardando'" :disabled="estado === 'guardando'" @click="compartir">
              {{ estado === 'guardando' ? 'Guardando ubicación…' : 'Compartir mi ubicación' }}
            </UButton>
            <p v-if="expiracion" class="mt-4 text-sm text-gray-600">Vence el {{ expiracion }} (hora de Honduras).</p>
          </template>
          <UButton v-if="estado === 'error'" class="mt-5" variant="outline" @click="validar">Validar de nuevo</UButton>
          <p v-if="estado === 'invalido'" class="mt-3 text-gray-600">Si todavía necesitas compartir tu ubicación, pide un enlace nuevo.</p>
        </template>
      </div>
    </AppContainer>
  </section>
</template>
