export default defineEventHandler(async (event) => {

    const token = getRouterParam(event, 'token')

    if (!token) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token requerido'
        })
    }

    return await lainezApi(
        `/cotizaciones/${encodeURIComponent(token)}/planes`
    )
})
