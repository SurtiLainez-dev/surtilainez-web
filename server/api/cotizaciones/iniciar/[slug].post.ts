export default defineEventHandler(async (event) => {
    const slug = getRouterParam(event, 'slug')

    if (!slug) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Artículo inválido'
        })
    }

    return await lainezApi(
        `/cotizaciones/iniciar/${encodeURIComponent(slug)}`,
        {
            method: 'POST'
        }
    )
})
