import type { PublicacionesPagina } from '~/types/portada'

export default defineEventHandler((event) => {
  const { page, per_page } = getQuery(event)
  return nestWebApi<PublicacionesPagina>('/publicaciones', { page, per_page })
})
