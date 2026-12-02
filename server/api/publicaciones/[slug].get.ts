import type { PublicacionWeb } from '~/types/portada'

export default defineEventHandler(event => nestWebApi<{ data: PublicacionWeb & { contenido: string } }>(
  '/publicaciones/' + encodeURIComponent(getRouterParam(event, 'slug') || ''),
))
