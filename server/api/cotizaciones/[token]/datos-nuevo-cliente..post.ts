export default defineEventHandler(async (event) => {
    const token = getRouterParam(event, 'token')
    const body = await readBody(event)

    if (!token) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token inválido'
        })
    }

    return await lainezApi(
        `/cotizaciones/${encodeURIComponent(token)}/datos-nuevo-cliente`,
        {
            method: 'POST',
            body
        }
    )
})
