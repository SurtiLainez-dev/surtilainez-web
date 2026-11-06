import type {
    OrdenEntregaPublica,
    OrdenEntregaResponse
} from '~/types/orden-entrega'

export const useOrdenEntrega = (
    token: Ref<string>
) => {

    /*
    |--------------------------------------------------------------------------
    | CONSULTA
    |--------------------------------------------------------------------------
    */


    const {
        data: response,
        pending,
        error,
        refresh
    } = useFetch<OrdenEntregaResponse>(
        // @ts-ignore
        () =>
            `/api/herramientas/ordenes_entrega/${encodeURIComponent(token.value)}`,
        {
            key: `orden-entrega-${token.value}`
        }
    )

    /*
    |--------------------------------------------------------------------------
    | ORDEN
    |--------------------------------------------------------------------------
    */

    const orden =
        computed<OrdenEntregaPublica | null>(() => {
            if (
                response.value?.estado !== 'ACTIVA' ||
                !response.value?.data
            ) {
                return null
            }

            return response.value.data
        })

    /*
    |--------------------------------------------------------------------------
    | ESTADO
    |--------------------------------------------------------------------------
    */

    const estado = computed(() => {
        if (pending.value) {
            return 'CARGANDO'
        }

        if (error.value) {
            const data =
                error.value?.data as any

            return (
                data?.estado ||
                data?.data?.estado ||
                'ERROR'
            )
        }

        return (
            response.value?.estado ||
            'ERROR'
        )
    })

    /*
    |--------------------------------------------------------------------------
    | MENSAJE
    |--------------------------------------------------------------------------
    */

    const mensajeEstado = computed(() => {
        if (error.value) {
            const data =
                error.value?.data as any

            return (
                data?.message ||
                data?.data?.message ||
                'No fue posible cargar esta orden de entrega.'
            )
        }

        return (
            response.value?.message ||
            ''
        )
    })

    /*
    |--------------------------------------------------------------------------
    | ENTREGA FÍSICA
    |--------------------------------------------------------------------------
    */

    const entregaFinalizada =
        computed(() => {
            return !!orden.value?.orden.entregado_at
        })

    /*
    |--------------------------------------------------------------------------
    | DIRECCIÓN
    |--------------------------------------------------------------------------
    */

    const direccionCompleta =
        computed(() => {
            if (!orden.value) {
                return ''
            }

            return [
                orden.value.direccion.colonia,
                orden.value.direccion.ciudad,
                orden.value.direccion.municipio,
                orden.value.direccion.departamento
            ]
                .filter(Boolean)
                .join(', ')
        })

    /*
    |--------------------------------------------------------------------------
    | FECHA
    |--------------------------------------------------------------------------
    */

    const fechaEntrega =
        computed(() => {
            const fecha =
                orden.value?.orden.fecha_programada

            if (!fecha) {
                return 'Por confirmar'
            }

            try {
                return new Intl.DateTimeFormat(
                    'es-HN',
                    {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                    }
                ).format(
                    new Date(fecha)
                )
            } catch {
                return fecha
            }
        })

    return {
        response,
        pending,
        error,
        refresh,

        orden,
        estado,
        mensajeEstado,

        entregaFinalizada,
        direccionCompleta,
        fechaEntrega
    }
}
