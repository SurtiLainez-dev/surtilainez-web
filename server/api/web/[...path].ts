export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path') || ''
  const recibo = event.method === 'GET' && /^qr\/[A-Za-z0-9_-]{15}(\/pdf)?$/.test(path)
  const garantia = event.method === 'POST' && /^garantias\/(consulta|fichas|evidencia(\/(completar|parte\/[1-9]\d?))?)$/.test(path)
  if (!recibo && !garantia) throw createError({ statusCode: 404 })

  const config = useRuntimeConfig(event)
  const headers = new Headers()
  for (const name of ['content-type', 'x-garantia-sesion', 'x-garantia-subida']) {
    const value = getRequestHeader(event, name)
    if (value) headers.set(name, value)
  }

  return sendProxy(event, config.nestApiUrl.replace(/\/$/, '') + '/web/' + path, {
    fetchOptions: garantia
      ? { method: 'POST', headers, body: getRequestWebStream(event), duplex: 'half' }
      : { method: 'GET', headers },
  })
})
