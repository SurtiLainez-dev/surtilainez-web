export default defineEventHandler(async (event) => {

    const token = getRouterParam(event, 'token')
    const body = await readBody(event)

    if (!token) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token requerido'
        })
    }

    return await lainezApi(
        `/cotizaciones/${encodeURIComponent(token)}/seleccionar-plan`,
        {
            method: 'POST',
            body
        }
    )
})
