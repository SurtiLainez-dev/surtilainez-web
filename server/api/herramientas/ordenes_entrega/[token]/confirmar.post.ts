export default defineEventHandler(
    async (event) => {
        const token =
            getRouterParam(event, 'token')

        if (!token) {
            throw createError({
                statusCode: 400,
                statusMessage:
                    'No se recibió el token de la orden de entrega.'
            })
        }

        const body =
            await readBody(event)

        if (!body) {
            throw createError({
                statusCode: 422,
                statusMessage:
                    'No se recibió la información de la recepción.'
            })
        }

        return await lainezApi(
            `/entrega/${encodeURIComponent(token)}/confirmar`,
            {
                method: 'POST',
                body
            }
        )
    }
)
