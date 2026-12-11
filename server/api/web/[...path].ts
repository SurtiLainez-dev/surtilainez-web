export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path') || ''
  const recibo = event.method === 'GET' && /^qr\/[A-Za-z0-9_-]{15}(\/pdf)?$/.test(path)
  const garantia = event.method === 'POST' && /^garantias\/(consulta|fichas|evidencia(\/(completar|parte\/[1-9]\d?))?)$/.test(path)
  const ubicacion = (event.method === 'GET' && /^dir-token\/[A-Za-z0-9]{30}$/.test(path))
    || (event.method === 'POST' && /^dir-token\/[A-Za-z0-9]{30}\/capturar$/.test(path))
  const deposito = path === 'depositos-whatsapp' && (event.method === 'GET' || event.method === 'POST')
  const traspaso = event.method === 'POST' && /^traspasos\/(acceso|elegir|detalle)$/.test(path)
  if (!recibo && !garantia && !ubicacion && !deposito && !traspaso) throw createError({ statusCode: 404 })
  if (ubicacion || deposito || traspaso) setResponseHeader(event, 'Cache-Control', 'no-store')

  const config = useRuntimeConfig(event)
  const headers = new Headers()
  for (const name of ['content-type', 'x-garantia-sesion', 'x-garantia-subida']) {
    const value = getRequestHeader(event, name)
    if (value) headers.set(name, value)
  }
  if (deposito) {
    const token = getRequestHeader(event, 'x-deposito-token')
    if (!token || !/^[a-f0-9]{64}$/.test(token)) throw createError({ statusCode: 410, message: 'El enlace de depósito venció o no es válido.' })
    headers.set('x-deposito-token', token)
    if (event.method === 'POST' && Number(getRequestHeader(event, 'content-length')) > 4 * 1024 * 1024 + 8192) {
      throw createError({ statusCode: 413, message: 'Adjunta un comprobante de hasta 4 MB.' })
    }
  }

  return sendProxy(event, config.nestApiUrl.replace(/\/$/, '') + (ubicacion ? '/tilk/' : '/web/') + path, {
    fetchOptions: event.method === 'POST'
      ? { method: 'POST', headers, body: getRequestWebStream(event), duplex: 'half' }
      : { method: 'GET', headers },
  })
})
