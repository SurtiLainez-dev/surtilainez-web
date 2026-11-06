import type {OrdenEntregaResponse} from '~/types/orden-entrega'

export default defineEventHandler(
    async (event): Promise<OrdenEntregaResponse> => {
        const token = getRouterParam(event, 'token')

        if (!token) {
            throw createError({
                statusCode: 400,
                statusMessage:
                    'No se recibió el token de la orden de entrega.'
            })
        }

        return await lainezApi<OrdenEntregaResponse>(
            `/entrega/${encodeURIComponent(token)}`
        )
    }
)
