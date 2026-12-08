<script setup lang="ts">
useSeoMeta({ title: 'Enviar comprobante de depósito', robots: 'noindex, nofollow' })
useHead({ meta: [{ name: 'referrer', content: 'no-referrer' }] })

const cliente = ref('')
const monto = ref('')
const fecha = ref('')
const observacion = ref('')
const archivo = ref<File>()
const referencia = ref('')
const error = ref('')
const cargando = ref(true)
const enviando = ref(false)
const api = '/api/web/depositos-whatsapp'
const hoy = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Tegucigalpa', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date())
let token = ''

function errorDeposito(causa: unknown, fallback: string) {
  const e = causa as { statusCode?: number; data?: { statusCode?: number; message?: unknown } }
  const codigo = e.data?.statusCode ?? e.statusCode
  if (codigo === 410) return 'Este enlace venció o no es válido. Solicita otro por WhatsApp.'
  if (codigo === 409) return 'Este enlace ya se usó para enviar un depósito.'
  if (codigo === 413) return 'Adjunta un comprobante de hasta 4 MB.'
  return codigo === 400 && typeof e.data?.message === 'string' ? e.data.message : fallback
}

onMounted(async () => {
  token = location.hash.slice(1)
  try {
    const datos = await $fetch<{ cliente: string }>(api, { headers: { 'x-deposito-token': token } })
    cliente.value = datos.cliente
  } catch (e) {
    error.value = errorDeposito(e, 'No pudimos abrir el formulario. Inténtalo de nuevo.')
  } finally {
    cargando.value = false
  }
})

function elegirArchivo(event: Event) {
  const input = event.target as HTMLInputElement
  archivo.value = input.files?.[0]
}

async function enviar() {
  if (enviando.value || referencia.value || !archivo.value) return
  error.value = ''
  if (archivo.value.size > 4 * 1024 * 1024) {
    error.value = 'El comprobante debe pesar hasta 4 MB.'
    return
  }
  enviando.value = true
  const datos = new FormData()
  datos.set('monto', monto.value)
  datos.set('fecha_deposito', fecha.value)
  datos.set('observacion', observacion.value)
  datos.set('comprobante', archivo.value)
  try {
    const resultado = await $fetch<{ referencia: string }>(api, {
      method: 'POST', headers: { 'x-deposito-token': token }, body: datos,
    })
    referencia.value = resultado.referencia
    archivo.value = undefined
  } catch (e) {
    error.value = errorDeposito(e, 'No pudimos enviar el comprobante. Inténtalo nuevamente.')
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <main class="deposito">
    <h1>Enviar comprobante de depósito</h1>
    <p v-if="cargando" role="status">Verificando el enlace…</p>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <section v-if="referencia" role="status">
      <h2>Comprobante recibido</h2>
      <p>Tu depósito quedó pendiente de revisión.</p>
      <p>Referencia de seguimiento <strong>{{ referencia }}</strong></p>
    </section>
    <form v-else-if="cliente" @submit.prevent="enviar">
      <p>Cliente <strong>{{ cliente }}</strong></p>
      <label for="deposito-monto">Monto depositado (L)</label>
      <input id="deposito-monto" v-model="monto" type="number" inputmode="decimal" min="0.01" max="9999999.99" step="0.01" required>
      <label for="deposito-fecha">Fecha del depósito</label>
      <input id="deposito-fecha" v-model="fecha" type="date" :max="hoy" required>
      <label for="deposito-archivo">Comprobante en PDF, JPG o PNG (máximo 4 MB)</label>
      <input id="deposito-archivo" type="file" accept="application/pdf,image/jpeg,image/png" required @change="elegirArchivo">
      <label for="deposito-cuentas">¿A qué cuentas deseas aplicar este depósito?</label>
      <textarea id="deposito-cuentas" v-model.trim="observacion" rows="3" maxlength="255" required />
      <button type="submit" :disabled="enviando">{{ enviando ? 'Enviando…' : 'Enviar comprobante' }}</button>
    </form>
  </main>
</template>

<style scoped>
.deposito { max-width: 40rem; margin: 2rem auto; padding: 1.5rem; }
.deposito h1 { font-size: clamp(1.55rem, 4vw, 2.25rem); margin-bottom: 1rem; }
.deposito form { display: grid; gap: .65rem; }
.deposito label { font-weight: 600; }
.deposito input, .deposito textarea { border: 1px solid #738295; border-radius: .45rem; padding: .65rem; width: 100%; }
.deposito button { background: #075787; color: #fff; border-radius: .45rem; padding: .8rem; margin-top: .5rem; }
.deposito button:disabled { opacity: .65; }
.error { color: #a41d2d; }
</style>
