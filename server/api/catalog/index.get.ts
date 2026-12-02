import type { CatalogoRespuesta } from '~/types/catalog'

export default defineEventHandler(event => {
  const { familia, subcategoria, buscar, marca, desde, hasta, orden, pagina } = getQuery(event)
  return nestWebApi<CatalogoRespuesta>('/articulos', { familia, subcategoria, buscar, marca, desde, hasta, orden, pagina })
})
