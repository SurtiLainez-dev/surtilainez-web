export async function nestWebApi<T>(path: string, query?: Record<string, unknown>, body?: Record<string, unknown>) {
  const config = useRuntimeConfig()
  try {
    return await $fetch<T>(config.nestApiUrl.replace(/\/$/, '') + '/web' + path, { query, ...(body ? { method: 'POST', body } : {}) })
  } catch (cause) {
    const status = (cause as { statusCode?: number }).statusCode
    if (status === 400 || status === 409) throw createError({ statusCode: status, statusMessage: 'Solicitud inválida' })
    if (status === 404) throw createError({ statusCode: 404, statusMessage: 'Contenido no encontrado' })
    throw createError({ statusCode: 503, statusMessage: 'Contenido no disponible' })
  }
}
