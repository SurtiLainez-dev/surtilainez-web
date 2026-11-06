export default defineEventHandler(async (event) => {
    const token = getRouterParam(event, 'token')

    if (!token) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token inválido'
        })
    }

    return await lainezApi(
        `/cotizaciones/${encodeURIComponent(token)}/precalificacion`,
        {
            method: 'POST'
        }
    )
})
