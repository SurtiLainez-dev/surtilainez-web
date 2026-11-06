export interface ConfirmarRecepcionArticuloPayload {
    articulo_id: number

    remision_articulo_id:
        number | null

    estado_recepcion:
        | 'RECIBIDO'
        | 'NO_RECIBIDO'

    estado_fisico: boolean
    empaque: boolean
    accesorios: boolean
    modelo: boolean
    color: boolean
    serie: boolean
    funcionamiento: boolean

    recibido_conforme: boolean

    observacion:
        string | null

    motivo_no_recepcion:
        string | null
}

export interface ConfirmarRecepcionPayload {
    nombre_recibe: string

    identidad_recibe:
        string | null

    telefono_recibe:
        string | null

    relacion_cliente: string

    firma: string

    acepta_declaracion: boolean

    tiene_incidencias: boolean

    articulos:
        ConfirmarRecepcionArticuloPayload[]
}

export interface ConfirmarRecepcionResponse {
    ok: boolean

    message: string

    data?: {
        recepcion_id?: number

        orden_entrega_id?: number

        entregada_at?: string

        es_digital?: number

        file_save?: string | null
    }
}

export const useOrdenEntregaRecepcion =
    () => {

        /*
        |--------------------------------------------------------------------------
        | CONFIRMAR
        |--------------------------------------------------------------------------
        */

        const confirmarRecepcion =
            async (
                token: string,
                payload:
                    ConfirmarRecepcionPayload
            ) => {
                return await $fetch<ConfirmarRecepcionResponse>(`/api/herramientas/ordenes_entrega/${encodeURIComponent(token)}/confirmar`,
                    // @ts-ignore
                    {method: 'POST', body: payload}
                )
            }

        return {
            confirmarRecepcion
        }
    }
