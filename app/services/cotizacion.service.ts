import type {
    CotizacionCondicionesPlan,
    CotizacionPlan,
    CotizacionResultado,
    CotizacionSesion
} from '~/types/cotizacion'

export const CotizacionService = () => {

    const iniciar = async (slug: string) => {
        return await $fetch<CotizacionSesion>(
            `/api/cotizaciones/iniciar/${encodeURIComponent(slug)}`,
            {
                method: 'POST'
            }
        )
    }

    const verificarIdentidad = async (
        token: string,
        identidad: string
    ) => {
        return await $fetch<{
            ok: boolean
            existe: boolean
            cliente?: {
                nombre: string
                apellido: string
                telefono: string | null
                codigo_pais?: string | null
            }
            message?: string
        }>(
            `/api/cotizaciones/${encodeURIComponent(token)}/identidad`,
            {
                method: 'POST',
                body: {
                    identidad
                }
            }
        )
    }

    const guardarDatosCliente = async (
        token: string,
        datos: {
            nombre: string
            apellido: string
            telefono: string
            codigo_pais: string
        }
    ) => {
        return await $fetch<{
            ok: boolean
            cliente_nuevo?: boolean
            cliente?: {
                nombre: string
                apellido: string
                telefono: string | null
                codigo_pais?: string | null
            }
            planes?: CotizacionPlan[]
            message?: string
        }>(
            `/api/cotizaciones/${encodeURIComponent(token)}/cliente`,
            {
                method: 'POST',
                body: datos
            }
        )
    }

    const obtenerPlanes = async (token: string) => {
        return await $fetch<{
            ok: boolean
            precio_contado?: number | null
            planes: CotizacionPlan[]
        }>(
            `/api/cotizaciones/${encodeURIComponent(token)}/planes`
        )
    }

    const seleccionarPlan = async (
        token: string,
        planRef: string
    ) => {
        return await $fetch<{
            ok: boolean
            plan: CotizacionCondicionesPlan
        }>(
            `/api/cotizaciones/${encodeURIComponent(token)}/seleccionar-plan`,
            {
                method: 'POST',
                body: {
                    plan_ref: planRef
                }
            }
        )
    }

    const calcular = async (
        token: string,
        datos: {
            prima: number
            meses: number
        }
    ) => {
        return await $fetch<{
            ok: boolean
            resultado: CotizacionResultado
        }>(
            `/api/cotizaciones/${encodeURIComponent(token)}/calcular`,
            {
                method: 'POST',
                body: datos
            }
        )
    }

    const enviarPrecalificacion = async (
        token: string
    ) => {
        return await $fetch(
            `/api/cotizaciones/${encodeURIComponent(token)}/precalificacion`,
            {
                method: 'POST'
            }
        )
    }

    return {
        iniciar,
        verificarIdentidad,
        guardarDatosCliente,
        obtenerPlanes,
        seleccionarPlan,
        calcular,
        enviarPrecalificacion
    }
}
