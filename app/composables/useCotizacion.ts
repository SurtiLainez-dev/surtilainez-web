import type {
    CotizacionArticulo,
    CotizacionCliente,
    CotizacionCondicionesPlan,
    CotizacionPaso,
    CotizacionPlan,
    CotizacionResultado
} from '~/types/cotizacion'

import { CotizacionService } from '~/services/cotizacion.service'

export const useCotizacion = () => {

    const service = CotizacionService()

    /*
     * ---------------------------------------------------------
     * ESTADO
     * ---------------------------------------------------------
     */

    const token = useState<string | null>(
        'cotizacion-token',
        () => null
    )

    const articulo = useState<CotizacionArticulo | null>(
        'cotizacion-articulo',
        () => null
    )

    const cliente = useState<CotizacionCliente | null>(
        'cotizacion-cliente',
        () => null
    )

    const clienteExiste = useState<boolean | null>(
        'cotizacion-cliente-existe',
        () => null
    )

    const planes = useState<CotizacionPlan[]>(
        'cotizacion-planes',
        () => []
    )

    const planSeleccionado = useState<CotizacionCondicionesPlan | null>(
        'cotizacion-plan',
        () => null
    )

    const resultado = useState<CotizacionResultado | null>(
        'cotizacion-resultado',
        () => null
    )

    const paso = useState<CotizacionPaso>(
        'cotizacion-paso',
        () => 'ARTICULO'
    )

    const cargando = ref(false)
    const procesando = ref(false)
    const error = ref<string | null>(null)

    /*
     * ---------------------------------------------------------
     * LIMPIAR
     * ---------------------------------------------------------
     */

    const limpiar = () => {

        token.value = null

        cliente.value = null
        clienteExiste.value = null

        planes.value = []

        planSeleccionado.value = null

        resultado.value = null

        error.value = null

        paso.value = 'ARTICULO'
    }

    /*
     * ---------------------------------------------------------
     * INICIAR COTIZACIÓN
     * ---------------------------------------------------------
     */

    const iniciar = async (slug: string) => {

        cargando.value = true
        error.value = null

        try {

            limpiar()

            const response = await service.iniciar(slug)

            token.value = response.token
            articulo.value = response.articulo

            paso.value = 'ARTICULO'

            return response

        } catch (e: any) {

            articulo.value = null

            error.value =
                e?.data?.message ||
                e?.response?._data?.message ||
                'No fue posible cargar la información del artículo.'

            throw e

        } finally {

            cargando.value = false

        }
    }

    /*
     * ---------------------------------------------------------
     * ARTÍCULO -> IDENTIDAD
     * ---------------------------------------------------------
     */

    const comenzarCotizacion = () => {

        error.value = null

        cliente.value = null
        clienteExiste.value = null

        paso.value = 'IDENTIDAD'
    }
    const volverPlanes = () => {
        error.value = null
        planSeleccionado.value = null
        resultado.value = null
        paso.value = 'PLANES'
    }

    /*
     * ---------------------------------------------------------
     * VERIFICAR IDENTIDAD
     * ---------------------------------------------------------
     */

    const verificarIdentidad = async (identidad: string) => {

        if (!token.value) {
            error.value = 'La sesión de cotización no está disponible.'
            return
        }

        procesando.value = true
        error.value = null

        try {

            const response = await service.verificarIdentidad(
                token.value,
                identidad
            )

            console.log('BACKEND IDENTIDAD:', response)

            clienteExiste.value = response.existe === true

            cliente.value = {
                nombre: response.cliente?.nombre ?? '',
                apellido: response.cliente?.apellido ?? '',
                telefono: response.cliente?.telefono ?? '',
                codigo_pais: response.cliente?.codigo_pais ?? '504'
            }

            paso.value = 'DATOS_CLIENTE'

            return response

        } catch (e: any) {

            console.error('ERROR IDENTIDAD:', e)

            error.value =
                e?.data?.message ||
                e?.response?._data?.message ||
                'No fue posible verificar la identidad.'

            throw e

        } finally {

            procesando.value = false

        }
    }

    /*
     * ---------------------------------------------------------
     * GUARDAR / CONFIRMAR CLIENTE
     * ---------------------------------------------------------
     *
     * Backend decide:
     *
     * - si existe -> usa cliente existente
     * - si no existe -> crea clientes
     * - crea/actualiza teléfono principal
     * - actualiza web_cotizaciones.cliente_id
     */

    const guardarDatosCliente = async (
        datos: {
            nombre: string
            apellido: string
            telefono: string
            codigo_pais: string
        }
    ) => {

        if (!token.value) {
            error.value = 'La sesión de cotización no está disponible.'
            return
        }

        procesando.value = true
        error.value = null

        try {

            const response = await service.guardarDatosCliente(
                token.value,
                datos
            )

            /*
             * Guardamos lo confirmado.
             */

            cliente.value = {
                nombre:
                    response.cliente?.nombre ||
                    datos.nombre,

                apellido:
                    response.cliente?.apellido ||
                    datos.apellido,

                telefono:
                    response.cliente?.telefono ??
                    datos.telefono,

                codigo_pais:
                    response.cliente?.codigo_pais ||
                    datos.codigo_pais
            }

            /*
             * En caso de que posteriormente decidamos
             * devolver planes directamente desde guardarCliente(),
             * ya queda soportado.
             */

            if (
                Array.isArray(response.planes) &&
                response.planes.length > 0
            ) {

                planes.value = response.planes

                paso.value = 'PLANES'

                return response
            }

            /*
             * Normalmente los obtenemos desde GET /planes.
             */

            const responsePlanes =
                await service.obtenerPlanes(
                    token.value
                )

            planes.value =
                responsePlanes?.planes || []

            paso.value = 'PLANES'

            return response

        } catch (e: any) {

            error.value =
                e?.data?.message ||
                e?.response?._data?.message ||
                'No fue posible guardar la información del cliente.'

            throw e

        } finally {

            procesando.value = false

        }
    }

    /*
     * ---------------------------------------------------------
     * SELECCIONAR PLAN
     * ---------------------------------------------------------
     */

    const seleccionarPlan = async (
        planRef: string
    ) => {

        if (!token.value) {
            error.value = 'La sesión de cotización no está disponible.'
            return
        }

        procesando.value = true
        error.value = null

        try {

            const response =
                await service.seleccionarPlan(
                    token.value,
                    planRef
                )

            planSeleccionado.value =
                response.plan

            paso.value = 'CONDICIONES'

            return response.plan

        } catch (e: any) {

            error.value =
                e?.data?.message ||
                e?.response?._data?.message ||
                'No fue posible seleccionar el plan.'

            throw e

        } finally {

            procesando.value = false

        }
    }

    /*
     * ---------------------------------------------------------
     * CALCULAR
     * ---------------------------------------------------------
     */

    const calcular = async (
        prima: number,
        meses: number
    ) => {

        if (!token.value) {
            error.value = 'La sesión de cotización no está disponible.'
            return
        }

        procesando.value = true
        error.value = null

        try {

            const response =
                await service.calcular(
                    token.value,
                    {
                        prima,
                        meses
                    }
                )

            resultado.value =
                response.resultado

            paso.value = 'RESULTADO'

            return response.resultado

        } catch (e: any) {

            error.value =
                e?.data?.message ||
                e?.response?._data?.message ||
                'No fue posible calcular la cuota.'

            throw e

        } finally {

            procesando.value = false

        }
    }

    /*
     * ---------------------------------------------------------
     * PRECALIFICACIÓN
     * ---------------------------------------------------------
     */

    const enviarPrecalificacion = async () => {

        if (!token.value) {
            error.value = 'La sesión de cotización no está disponible.'
            return
        }

        procesando.value = true
        error.value = null

        try {

            const response =
                await service.enviarPrecalificacion(
                    token.value
                )

            paso.value = 'PRECALIFICACION'

            return response

        } catch (e: any) {

            error.value =
                e?.data?.message ||
                e?.response?._data?.message ||
                'No fue posible enviar la precalificación.'

            throw e

        } finally {

            procesando.value = false

        }
    }

    /*
     * ---------------------------------------------------------
     * VOLVER
     * ---------------------------------------------------------
     */

    const volverArticulo = () => {
        error.value = null
        paso.value = 'ARTICULO'
    }

    const volverIdentidad = () => {
        error.value = null
        paso.value = 'IDENTIDAD'
    }

    /*
     * ---------------------------------------------------------
     * EXPORTAR
     * ---------------------------------------------------------
     */

    return {
        token,

        articulo,

        cliente,
        clienteExiste,

        planes,

        planSeleccionado,

        resultado,

        paso,

        cargando,
        procesando,
        error,

        iniciar,

        comenzarCotizacion,

        verificarIdentidad,

        guardarDatosCliente,

        seleccionarPlan,

        calcular,

        enviarPrecalificacion,

        volverArticulo,
        volverIdentidad,
        volverPlanes
    }
}
