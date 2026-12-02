<script setup lang="ts">
import { tipoPublicacion } from '~/types/portada'
import type { DetalleBlog } from '~/types/blog'

definePageMeta({ key: route => route.path })
const slug = String(useRoute().params.slug)
const config = useRuntimeConfig()
const { data, error } = await useFetch<{ data: DetalleBlog }>('/api/publicaciones/' + encodeURIComponent(slug))
if (error.value || !data.value?.data) {
  const statusCode = error.value?.statusCode ?? 404
  throw createError({ statusCode, statusMessage: statusCode === 404 ? 'Publicación no encontrada' : 'El blog no está disponible', fatal: true })
}
const publicacion = computed(() => data.value?.data)
const enlace = new URL('/blog/' + encodeURIComponent(slug), config.public.siteUrl).href
const facebook = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(enlace)
const whatsapp = computed(() => 'https://wa.me/?text=' + encodeURIComponent((publicacion.value?.titulo || '') + '\n' + enlace))
const enlaceVisible = ref(false)
const aviso = ref('')

async function copiar() {
  try {
    await navigator.clipboard.writeText(enlace)
    aviso.value = 'Enlace copiado.'
  } catch {
    enlaceVisible.value = true
    aviso.value = 'Selecciona y copia el enlace.'
  }
}

async function compartir() {
  if (!navigator.share) {
    await copiar()
    return
  }
  try {
    await navigator.share({ title: publicacion.value?.titulo, url: enlace })
  } catch (error) {
    if (!(error instanceof Error) || error.name !== 'AbortError') await copiar()
  }
}
const fecha = computed(() => {
  const valor = publicacion.value?.fecha_publicacion || publicacion.value?.created_at
  return valor ? new Intl.DateTimeFormat('es-HN', { dateStyle: 'long', timeZone: 'America/Tegucigalpa' }).format(new Date(valor)) : null
})
useSeoMeta({ title: () => publicacion.value?.titulo, description: () => publicacion.value?.resumen || undefined, ogImage: () => publicacion.value?.imagen_portada || undefined, ogUrl: enlace, ogType: 'article' })
useHead({ link: [{ rel: 'canonical', href: enlace }] })
</script>

<template>
  <article v-if="publicacion" class="bg-[var(--lainez-background)] py-8 sm:py-14">
    <AppContainer>
      <div class="mx-auto max-w-4xl">
        <NuxtLink to="/blog" class="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--lainez-blue)] hover:underline">← Volver al blog</NuxtLink>
        <header class="mb-6 mt-4 max-w-3xl">
          <div class="flex flex-wrap items-center gap-3 text-sm">
            <span class="rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-[var(--lainez-blue)]">{{ tipoPublicacion[publicacion.tipo] }}</span>
            <time v-if="fecha" :datetime="publicacion.fecha_publicacion || publicacion.created_at || undefined" class="text-gray-600">{{ fecha }}</time>
          </div>
          <h1 class="mt-4 break-words text-3xl font-bold tracking-tight sm:text-5xl">{{ publicacion.titulo }}</h1>
          <p v-if="publicacion.resumen" class="mt-4 break-words text-lg leading-relaxed text-gray-600">{{ publicacion.resumen }}</p>
          <div aria-label="Compartir publicación" class="mt-5 flex flex-wrap gap-2">
            <UButton :to="facebook" external target="_blank" rel="noopener noreferrer" color="neutral" variant="outline" label="Facebook" />
            <UButton :to="whatsapp" external target="_blank" rel="noopener noreferrer" color="neutral" variant="outline" label="WhatsApp" />
            <UButton icon="i-lucide-share-2" color="neutral" variant="outline" label="Compartir" @click="compartir" />
            <UButton icon="i-lucide-link" color="neutral" variant="outline" label="Copiar enlace" @click="copiar" />
            <UButton color="neutral" variant="ghost" label="Instagram" @click="enlaceVisible = !enlaceVisible" />
          </div>
          <div v-if="enlaceVisible" class="mt-2 space-y-2 rounded-xl bg-white p-3 text-sm text-gray-700">
            <p>Copia el enlace y agrégalo a una historia de Instagram con el sticker de enlace.</p>
            <input :value="enlace" readonly aria-label="Enlace de la publicación" class="w-full rounded-lg border border-gray-300 p-2" @focus="($event.target as HTMLInputElement).select()">
          </div>
          <p v-if="aviso" role="status" class="mt-2 text-sm text-gray-600">{{ aviso }}</p>
        </header>
        <img v-if="publicacion.imagen_portada" :src="publicacion.imagen_portada" alt="" class="mb-6 max-h-[560px] w-full rounded-2xl object-cover">
        <div class="blog-content break-words rounded-2xl border border-gray-200 bg-white p-5 text-gray-800 sm:p-10" v-html="publicacion.contenido" />
        <BlogComplementos class="mt-6" :publicacion="publicacion" />
        <BlogComentarios v-if="publicacion.comentarios_habilitados" class="mt-6" :slug="slug" :comentarios="publicacion.comentarios ?? []" />
      </div>
    </AppContainer>
  </article>
</template>

<style scoped>
.blog-content { line-height: 1.75; }
.blog-content :deep(:where(p, ul, ol, blockquote, hr) + *) { margin-top: 1rem; }
.blog-content :deep(h2) { margin-block: 1.5rem .65rem; font-size: 1.5rem; font-weight: 700; line-height: 1.3; }
.blog-content :deep(h3), .blog-content :deep(h4) { margin-block: 1.2rem .5rem; font-size: 1.25rem; font-weight: 650; }
.blog-content :deep(ul) { list-style: disc; padding-inline-start: 1.4rem; }
.blog-content :deep(ol) { list-style: decimal; padding-inline-start: 1.4rem; }
.blog-content :deep(blockquote) { border-inline-start: 3px solid var(--lainez-blue); padding-inline-start: 1rem; }
.blog-content :deep(a) { color: var(--lainez-blue); text-decoration: underline; }
</style>
