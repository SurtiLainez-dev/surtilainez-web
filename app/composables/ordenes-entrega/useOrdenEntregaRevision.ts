import type {
    OrdenEntregaArticulo,
    OrdenEntregaPublica
} from '~/types/orden-entrega'

export type RevisionKey =
    | 'estado_fisico'
    | 'empaque'
    | 'accesorios'
    | 'modelo'
    | 'color'
    | 'serie'
    | 'funcionamiento'

export type EstadoRecepcionArticulo =
    | 'PENDIENTE'
    | 'RECIBIDO'
    | 'NO_RECIBIDO'

export interface RevisionArticulo {
    estado_fisico: boolean
    empaque: boolean
    accesorios: boolean
    modelo: boolean
    color: boolean
    serie: boolean
    funcionamiento: boolean

    estado_recepcion:
        EstadoRecepcionArticulo

    observacion: string
    motivo_no_recepcion: string
}

export const useOrdenEntregaRevision = (
    orden: Ref<OrdenEntregaPublica | null>,
    entregaFinalizada: Ref<boolean>
) => {

    /*
    |--------------------------------------------------------------------------
    | CONFIGURACIÓN
    |--------------------------------------------------------------------------
    */

    const MINIMO_VERIFICACIONES = 4

    const verificaciones: Array<{
        key: RevisionKey
        titulo: string
        descripcion: string
        icon: string
    }> = [
        {
            key: 'estado_fisico',
            titulo: 'Estado físico',
            descripcion:
                'Sin golpes, rayones, abolladuras o daños visibles.',
            icon: 'i-lucide-shield-check'
        },
        {
            key: 'empaque',
            titulo: 'Empaque y protección',
            descripcion:
                'Empaque, protecciones y presentación en buenas condiciones.',
            icon: 'i-lucide-package-check'
        },
        {
            key: 'accesorios',
            titulo: 'Piezas y accesorios',
            descripcion:
                'Accesorios, piezas y componentes correspondientes completos.',
            icon: 'i-lucide-box'
        },
        {
            key: 'modelo',
            titulo: 'Modelo correcto',
            descripcion:
                'El modelo entregado corresponde al producto adquirido.',
            icon: 'i-lucide-tag'
        },
        {
            key: 'color',
            titulo: 'Color correcto',
            descripcion:
                'El color del artículo corresponde con el producto solicitado.',
            icon: 'i-lucide-palette'
        },
        {
            key: 'serie',
            titulo: 'Número de serie',
            descripcion:
                'La serie del producto corresponde con la unidad entregada.',
            icon: 'i-lucide-scan-barcode'
        },
        {
            key: 'funcionamiento',
            titulo: 'Funcionamiento básico',
            descripcion:
                'Se realizó una comprobación básica cuando corresponde.',
            icon: 'i-lucide-power'
        }
    ]

    /*
    |--------------------------------------------------------------------------
    | REVISIONES
    |--------------------------------------------------------------------------
    */

    const revisiones =
        reactive<Record<string, RevisionArticulo>>({})

    const crearRevision =
        (): RevisionArticulo => ({
            estado_fisico: false,
            empaque: false,
            accesorios: false,
            modelo: false,
            color: false,
            serie: false,
            funcionamiento: false,

            estado_recepcion:
                'PENDIENTE',

            observacion: '',
            motivo_no_recepcion: ''
        })

    /*
    |--------------------------------------------------------------------------
    | KEY ARTÍCULO
    |--------------------------------------------------------------------------
    */

    const articuloKey = (
        articulo: OrdenEntregaArticulo,
        index: number
    ) => {
        if (articulo.remision_articulo_id) {
            return `remision-${articulo.remision_articulo_id}`
        }

        return `articulo-${articulo.articulo_id}-${index}`
    }

    /*
    |--------------------------------------------------------------------------
    | OBTENER REVISIÓN
    |--------------------------------------------------------------------------
    */

    const getRevision = (
        articulo: OrdenEntregaArticulo,
        index: number
    ): RevisionArticulo => {
        const key =
            articuloKey(
                articulo,
                index
            )

        if (!revisiones[key]) {
            revisiones[key] =
                crearRevision()
        }

        return revisiones[key]
    }

    /*
    |--------------------------------------------------------------------------
    | INICIALIZAR
    |--------------------------------------------------------------------------
    */

    const inicializarRevisiones = () => {
        if (!orden.value) {
            return
        }

        orden.value.articulos.forEach(
            // @ts-ignore
            (articulo, index) => {
                const key =
                    articuloKey(
                        articulo,
                        index
                    )

                if (!revisiones[key]) {
                    revisiones[key] =
                        crearRevision()
                }
            }
        )
    }

    watch(
        orden,
        () => {
            inicializarRevisiones()
        },
        {
            immediate: true
        }
    )

    /*
    |--------------------------------------------------------------------------
    | CHECK
    |--------------------------------------------------------------------------
    */

    const cantidadChecks = (
        articulo: OrdenEntregaArticulo,
        index: number
    ) => {
        const revision =
            getRevision(
                articulo,
                index
            )

        return verificaciones.filter(
            item =>
                revision[item.key]
        ).length
    }

    const articuloRevisado = (
        articulo: OrdenEntregaArticulo,
        index: number
    ) => {
        return (
            cantidadChecks(
                articulo,
                index
            ) >= MINIMO_VERIFICACIONES
        )
    }

    const toggleCheck = (
        articulo: OrdenEntregaArticulo,
        index: number,
        check: RevisionKey
    ) => {
        if (!entregaFinalizada.value) {
            return
        }

        const revision =
            getRevision(
                articulo,
                index
            )

        revision[check] =
            !revision[check]

        /*
        |--------------------------------------------------------------------------
        | SI ESTABA RECIBIDO Y BAJA DE 4
        |--------------------------------------------------------------------------
        */

        if (
            revision.estado_recepcion === 'RECIBIDO' &&
            cantidadChecks(
                articulo,
                index
            ) < MINIMO_VERIFICACIONES
        ) {
            revision.estado_recepcion =
                'PENDIENTE'
        }
    }

    /*
    |--------------------------------------------------------------------------
    | RECIBIR
    |--------------------------------------------------------------------------
    */

    const recibirArticulo = (
        articulo: OrdenEntregaArticulo,
        index: number
    ) => {
        if (!entregaFinalizada.value) {
            return
        }

        if (
            !articuloRevisado(
                articulo,
                index
            )
        ) {
            return
        }

        const revision =
            getRevision(
                articulo,
                index
            )

        revision.estado_recepcion =
            'RECIBIDO'

        revision.motivo_no_recepcion = ''
    }

    /*
    |--------------------------------------------------------------------------
    | NO RECIBIR
    |--------------------------------------------------------------------------
    */

    const reportarNoRecepcion = (
        articulo: OrdenEntregaArticulo,
        index: number
    ) => {
        if (!entregaFinalizada.value) {
            return
        }

        const revision =
            getRevision(
                articulo,
                index
            )

        revision.estado_recepcion =
            'NO_RECIBIDO'
    }

    const cancelarNoRecepcion = (
        articulo: OrdenEntregaArticulo,
        index: number
    ) => {
        const revision =
            getRevision(
                articulo,
                index
            )

        revision.estado_recepcion =
            'PENDIENTE'

        revision.motivo_no_recepcion = ''
    }

    /*
    |--------------------------------------------------------------------------
    | PROCESADOS
    |--------------------------------------------------------------------------
    */

    const cantidadArticulosProcesados =
        computed(() => {
            if (!orden.value) {
                return 0
            }

            return orden.value.articulos.filter(
                // @ts-ignore
                (articulo, index) => {
                    const revision =
                        getRevision(
                            articulo,
                            index
                        )

                    if (
                        revision.estado_recepcion ===
                        'RECIBIDO'
                    ) {
                        return true
                    }

                    if (
                        revision.estado_recepcion ===
                        'NO_RECIBIDO'
                    ) {
                        return (
                            revision
                                .motivo_no_recepcion
                                .trim()
                                .length >= 5
                        )
                    }

                    return false
                }
            ).length
        })

    /*
    |--------------------------------------------------------------------------
    | PROGRESO
    |--------------------------------------------------------------------------
    */

    const progreso =
        computed(() => {
            const total =
                orden.value?.articulos.length || 0

            if (!total) {
                return 0
            }

            return Math.round(
                (
                    cantidadArticulosProcesados.value /
                    total
                ) * 100
            )
        })

    /*
    |--------------------------------------------------------------------------
    | TODOS PROCESADOS
    |--------------------------------------------------------------------------
    */

    const todosProcesados =
        computed(() => {
            if (
                !orden.value ||
                !orden.value.articulos.length
            ) {
                return false
            }

            return orden.value.articulos.every(
                // @ts-ignore
                (articulo, index) => {
                    const revision =
                        getRevision(
                            articulo,
                            index
                        )

                    if (
                        revision.estado_recepcion ===
                        'RECIBIDO'
                    ) {
                        return true
                    }

                    if (
                        revision.estado_recepcion ===
                        'NO_RECIBIDO'
                    ) {
                        return (
                            revision
                                .motivo_no_recepcion
                                .trim()
                                .length >= 5
                        )
                    }

                    return false
                }
            )
        })

    /*
    |--------------------------------------------------------------------------
    | INCIDENCIAS
    |--------------------------------------------------------------------------
    */

    const hayArticulosNoRecibidos =
        computed(() => {
            if (!orden.value) {
                return false
            }

            return orden.value.articulos.some(
                // @ts-ignore
                (articulo, index) =>
                    getRevision(
                        articulo,
                        index
                    ).estado_recepcion ===
                    'NO_RECIBIDO'
            )
        })

    return {
        MINIMO_VERIFICACIONES,

        verificaciones,
        revisiones,

        articuloKey,
        getRevision,

        cantidadChecks,
        articuloRevisado,
        toggleCheck,

        recibirArticulo,
        reportarNoRecepcion,
        cancelarNoRecepcion,

        cantidadArticulosProcesados,
        progreso,
        todosProcesados,
        hayArticulosNoRecibidos
    }
}
