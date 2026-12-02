import type { ArticuloWeb } from '~/types/portada'

export default defineEventHandler(event => nestWebApi<{ data: ArticuloWeb }>(
  '/articulos/' + encodeURIComponent(getRouterParam(event, 'slug') || ''),
))
