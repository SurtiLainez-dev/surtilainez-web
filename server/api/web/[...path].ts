export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path') || ''
  const recibo = event.method === 'GET' && /^qr\/[A-Za-z0-9_-]{15}(\/pdf)?$/.test(path)
  const garantia = event.method === 'POST' && /^garantias\/(consulta|fichas|evidencia(\/(completar|parte\/[1-9]\d?))?)$/.test(path)
  const ubicacion = (event.method === 'GET' && /^dir-token\/[A-Za-z0-9]{30}$/.test(path))
    || (event.method === 'POST' && /^dir-token\/[A-Za-z0-9]{30}\/capturar$/.test(path))
  if (!recibo && !garantia && !ubicacion) throw createError({ statusCode: 404 })
  if (ubicacion) setResponseHeader(event, 'Cache-Control', 'no-store')

  const config = useRuntimeConfig(event)
  const headers = new Headers()
  for (const name of ['content-type', 'x-garantia-sesion', 'x-garantia-subida']) {
    const value = getRequestHeader(event, name)
    if (value) headers.set(name, value)
  }

  return sendProxy(event, config.nestApiUrl.replace(/\/$/, '') + (ubicacion ? '/tilk/' : '/web/') + path, {
    fetchOptions: event.method === 'POST'
      ? { method: 'POST', headers, body: getRequestWebStream(event), duplex: 'half' }
      : { method: 'GET', headers },
  })
})
