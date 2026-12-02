import type { ArticuloWeb } from '~/types/portada'

export default defineEventHandler(() => nestWebApi<{ data: ArticuloWeb[] }>('/top20'))
