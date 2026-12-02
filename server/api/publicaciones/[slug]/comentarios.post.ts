export default defineEventHandler(async event => {
  const slug = getRouterParam(event, 'slug') || ''
  const body = await readBody(event)
  return nestWebApi<{ ok: boolean }>('/publicaciones/' + encodeURIComponent(slug) + '/comentarios', undefined, {
    nombre: body?.nombre, mensaje: body?.mensaje, sitio: body?.sitio,
  })
})
