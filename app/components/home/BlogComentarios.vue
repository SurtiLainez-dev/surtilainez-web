<script setup lang="ts">
import type { ComentarioBlog } from '~/types/blog'

const props = defineProps<{ slug: string; comentarios: ComentarioBlog[] }>()
const nombre = ref('')
const mensaje = ref('')
const sitio = ref('')
const enviando = ref(false)
const enviado = ref(false)
const error = ref('')
const fecha = new Intl.DateTimeFormat('es-HN', { dateStyle: 'medium', timeZone: 'America/Tegucigalpa' })

async function enviar() {
  if (enviando.value || enviado.value) return
  enviando.value = true
  error.value = ''
  try {
    await $fetch('/api/publicaciones/' + encodeURIComponent(props.slug) + '/comentarios', {
      method: 'POST', body: { nombre: nombre.value, mensaje: mensaje.value, sitio: sitio.value },
    })
    enviado.value = true
    nombre.value = ''
    mensaje.value = ''
  } catch {
    error.value = 'No pudimos recibir tu comentario. Intenta nuevamente.'
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <section aria-labelledby="comentarios-blog" class="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
    <h2 id="comentarios-blog" class="text-xl font-bold">Comentarios</h2>
    <div v-if="comentarios.length" class="mt-4 divide-y divide-gray-100">
      <article v-for="item in comentarios" :key="item.id" class="py-3">
        <div class="flex flex-wrap items-center gap-2">
          <strong class="break-words">{{ item.nombre }}</strong>
          <time :datetime="item.created_at" class="text-sm text-gray-600">{{ fecha.format(new Date(item.created_at)) }}</time>
        </div>
        <p class="mt-1 whitespace-pre-wrap break-words text-gray-700">{{ item.mensaje }}</p>
      </article>
    </div>
    <p v-else class="mt-3 text-sm text-gray-600">Todavía no hay comentarios publicados.</p>
    <p v-if="enviado" class="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-900" role="status">Recibimos tu comentario. Aparecerá después de la revisión.</p>
    <form v-else class="mt-5 space-y-3 border-t border-gray-100 pt-4" @submit.prevent="enviar">
      <label class="block text-sm font-medium">Tu nombre
        <input v-model.trim="nombre" required maxlength="80" autocomplete="name" class="mt-1 block min-h-11 w-full max-w-sm rounded-lg border border-gray-300 px-3 text-base">
      </label>
      <label class="block text-sm font-medium">Comentario
        <textarea v-model.trim="mensaje" required maxlength="1500" rows="4" class="mt-1 block w-full rounded-lg border border-gray-300 p-3 text-base" />
      </label>
      <div hidden><input v-model="sitio" type="text" tabindex="-1" autocomplete="off"></div>
      <p class="text-sm text-gray-600">El equipo revisará tu comentario antes de publicarlo.</p>
      <p v-if="error" role="alert" class="text-sm text-red-700">{{ error }}</p>
      <UButton type="submit" :loading="enviando" label="Enviar comentario" />
    </form>
  </section>
</template>
