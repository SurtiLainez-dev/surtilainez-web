<script setup lang="ts">

/*
|--------------------------------------------------------------------------
| ROUTE
|--------------------------------------------------------------------------
*/

import {useOrdenEntrega} from "../../../../composables/ordenes-entrega/useOrdenEntrega";
import {useOrdenEntregaRevision} from "../../../../composables/ordenes-entrega/useOrdenEntregaRevision";
import {useOrdenEntregaFirma} from "../../../../composables/ordenes-entrega/useOrdenEntregaFirma";
import {useOrdenEntregaRecepcion} from "../../../../composables/ordenes-entrega/useOrdenEntregaRecepcion";

const route = useRoute()

const token = computed(() => {
  return String(
      route.params.token || ''
  )
})

/*
|--------------------------------------------------------------------------
| ORDEN
|--------------------------------------------------------------------------
*/

const {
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
} = useOrdenEntrega(token)

/*
|--------------------------------------------------------------------------
| REVISIÓN DE ARTÍCULOS
|--------------------------------------------------------------------------
*/

const {
  verificaciones,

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
} = useOrdenEntregaRevision(
    orden,
    entregaFinalizada
)

/*
|--------------------------------------------------------------------------
| FIRMA
|--------------------------------------------------------------------------
*/

const {
  firmaAbierta,
  firmaCanvas,
  firmaData,
  firmaTieneTrazos,

  abrirFirma,

  iniciarFirma,
  dibujarFirma,
  terminarFirma,

  limpiarFirma,
  guardarFirma
} = useOrdenEntregaFirma()

/*
|--------------------------------------------------------------------------
| RECEPCIÓN API
|--------------------------------------------------------------------------
*/

const {
  confirmarRecepcion:
      enviarConfirmacionRecepcion
} = useOrdenEntregaRecepcion()

/*
|--------------------------------------------------------------------------
| DATOS DEL RECEPTOR
|--------------------------------------------------------------------------
*/

const nombreRecibe =
    ref('')

const identidadRecibe =
    ref('')

const relacionCliente =
    ref('CLIENTE')

const aceptaDeclaracion =
    ref(false)

/*
|--------------------------------------------------------------------------
| MODALES
|--------------------------------------------------------------------------
*/

const declaracionAbierta =
    ref(false)

/*
|--------------------------------------------------------------------------
| ENVÍO
|--------------------------------------------------------------------------
*/

const guardandoRecepcion =
    ref(false)

const errorConfirmacion =
    ref('')

/*
|--------------------------------------------------------------------------
| INICIALIZAR DATOS DEL CLIENTE
|--------------------------------------------------------------------------
*/

watch(
    orden,
    nuevaOrden => {
      if (!nuevaOrden) {
        return
      }

      /*
      |--------------------------------------------------------------------------
      | SOLO PRECARGAMOS SI TODAVÍA ESTÁ VACÍO
      |--------------------------------------------------------------------------
      */

      if (!nombreRecibe.value) {
        nombreRecibe.value =
            nuevaOrden.cliente.nombre || ''
      }

      if (!identidadRecibe.value) {
        identidadRecibe.value =
            nuevaOrden.cliente.identidad || ''
      }
    },
    {
      immediate: true
    }
)

/*
|--------------------------------------------------------------------------
| PUEDE CONFIRMAR
|--------------------------------------------------------------------------
*/

const puedeConfirmar =
    computed(() => {
      if (!entregaFinalizada.value) {
        return false
      }

      if (!todosProcesados.value) {
        return false
      }

      if (
          nombreRecibe.value
              .trim()
              .length < 3
      ) {
        return false
      }

      if (!relacionCliente.value) {
        return false
      }

      if (!aceptaDeclaracion.value) {
        return false
      }

      if (!firmaData.value) {
        return false
      }

      return true
    })

/*
|--------------------------------------------------------------------------
| VOLVER ARTÍCULO A PENDIENTE
|--------------------------------------------------------------------------
*/

const volverArticuloPendiente = (
    articulo: any,
    index: number
) => {
  const revision =
      getRevision(
          articulo,
          index
      )

  revision.estado_recepcion =
      'PENDIENTE'

  revision.motivo_no_recepcion =
      ''
}

/*
|--------------------------------------------------------------------------
| CONFIRMAR RECEPCIÓN
|--------------------------------------------------------------------------
*/

const confirmarRecepcion =
    async () => {
      if (
          !puedeConfirmar.value ||
          !orden.value ||
          guardandoRecepcion.value
      ) {
        return
      }

      errorConfirmacion.value =
          ''

      guardandoRecepcion.value =
          true

      try {

        /*
        |--------------------------------------------------------------------------
        | ARTÍCULOS
        |--------------------------------------------------------------------------
        */

        const articulos =
            orden.value.articulos.map(
                (
                    articulo,
                    index
                ) => {
                  const revision =
                      getRevision(
                          articulo,
                          index
                      )

                  return {
                    articulo_id:
                    articulo.articulo_id,

                    remision_articulo_id:
                        articulo.remision_articulo_id ||
                        null,

                    estado_recepcion:
                        revision.estado_recepcion as
                            'RECIBIDO' |
                            'NO_RECIBIDO',

                    estado_fisico:
                    revision.estado_fisico,

                    empaque:
                    revision.empaque,

                    accesorios:
                    revision.accesorios,

                    modelo:
                    revision.modelo,

                    color:
                    revision.color,

                    serie:
                    revision.serie,

                    funcionamiento:
                    revision.funcionamiento,

                    recibido_conforme:
                        revision.estado_recepcion ===
                        'RECIBIDO',

                    observacion:
                        revision.observacion
                            .trim() ||
                        null,

                    motivo_no_recepcion:
                        revision.estado_recepcion ===
                        'NO_RECIBIDO'
                            ? (
                                revision
                                    .motivo_no_recepcion
                                    .trim() ||
                                null
                            )
                            : null
                  }
                }
            )

        /*
        |--------------------------------------------------------------------------
        | PAYLOAD
        |--------------------------------------------------------------------------
        */

        const payload = {
          nombre_recibe:
              nombreRecibe.value
                  .trim(),

          identidad_recibe:
              identidadRecibe.value
                  .trim() ||
              null,

          telefono_recibe:
              null,

          relacion_cliente:
          relacionCliente.value,

          firma:
          firmaData.value,

          acepta_declaracion:
          aceptaDeclaracion.value,

          tiene_incidencias:
          hayArticulosNoRecibidos.value,

          articulos
        }

        /*
        |--------------------------------------------------------------------------
        | ENVIAR
        |--------------------------------------------------------------------------
        */

        const resultado =
            await enviarConfirmacionRecepcion(
                token.value,
                payload
            )

        if (!resultado?.ok) {
          throw new Error(
              resultado?.message ||
              'No fue posible confirmar la recepción.'
          )
        }

        /*
        |--------------------------------------------------------------------------
        | RECARGAR ORDEN
        |--------------------------------------------------------------------------
        */

        await refresh()

      } catch (error: any) {
        console.error(
            'Error confirmando recepción:',
            error
        )

        errorConfirmacion.value =
            error?.data?.message ||
            error?.data?.statusMessage ||
            error?.response?._data?.message ||
            error?.message ||
            'No fue posible confirmar la recepción.'
      } finally {
        guardandoRecepcion.value =
            false
      }
    }

/*
|--------------------------------------------------------------------------
| SEO
|--------------------------------------------------------------------------
*/

useSeoMeta({
  title: computed(() => {
    if (orden.value?.orden?.codigo) {
      return (
          `Recepción ${orden.value.orden.codigo} | Surtidora Laínez`
      )
    }

    return 'Recepción de entrega | Surtidora Laínez'
  }),

  description:
      'Revisión y confirmación digital de orden de entrega.'
})
</script>

<template>
  <div
      class="
        min-h-screen
        bg-slate-50
        text-slate-900
      "
  >
    <!--
    |--------------------------------------------------------------------------
    | CARGANDO
    |--------------------------------------------------------------------------
    -->

    <div
        v-if="estado === 'CARGANDO'"
        class="
          flex
          min-h-screen
          items-center
          justify-center
          px-6
        "
    >
      <div class="text-center">
        <div
            class="
              mx-auto
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-white
              shadow-sm
            "
        >
          <UIcon
              name="i-lucide-loader-circle"
              class="
                h-7
                w-7
                animate-spin
                text-slate-700
              "
          />
        </div>

        <div
            class="
              mt-4
              text-sm
              font-bold
              text-slate-800
            "
        >
          Cargando orden
        </div>

        <div
            class="
              mt-1
              text-xs
              text-slate-400
            "
        >
          Espera un momento...
        </div>
      </div>
    </div>

    <!--
    |--------------------------------------------------------------------------
    | COMPLETADA
    |--------------------------------------------------------------------------
    -->

    <div
        v-else-if="estado === 'COMPLETADA'"
        class="
          flex
          min-h-screen
          items-center
          justify-center
          px-5
          py-10
        "
    >
      <div
          class="
            w-full
            max-w-md
            rounded-3xl
            border
            border-emerald-200
            bg-white
            p-6
            text-center
            shadow-sm
          "
      >
        <div
            class="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-emerald-100
              text-emerald-700
            "
        >
          <UIcon
              name="i-lucide-circle-check-big"
              class="h-8 w-8"
          />
        </div>

        <h1
            class="
              mt-5
              text-xl
              font-black
              text-slate-900
            "
        >
          Recepción confirmada
        </h1>

        <p
            class="
              mt-2
              text-sm
              leading-6
              text-slate-500
            "
        >
          {{
            mensajeEstado ||
            'Esta orden de entrega ya fue confirmada correctamente.'
          }}
        </p>

        <div
            class="
              mt-6
              rounded-xl
              bg-emerald-50
              p-4
              text-xs
              leading-5
              text-emerald-700
            "
        >
          Gracias por confirmar la recepción
          de tu compra con Surtidora Laínez.
        </div>
      </div>
    </div>

    <!--
    |--------------------------------------------------------------------------
    | EXPIRADO
    |--------------------------------------------------------------------------
    -->

    <div
        v-else-if="estado === 'EXPIRADO'"
        class="
          flex
          min-h-screen
          items-center
          justify-center
          px-5
          py-10
        "
    >
      <div
          class="
            w-full
            max-w-md
            rounded-3xl
            border
            border-amber-200
            bg-white
            p-6
            text-center
            shadow-sm
          "
      >
        <div
            class="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-amber-100
              text-amber-700
            "
        >
          <UIcon
              name="i-lucide-clock-alert"
              class="h-8 w-8"
          />
        </div>

        <h1
            class="
              mt-5
              text-xl
              font-black
              text-slate-900
            "
        >
          Enlace vencido
        </h1>

        <p
            class="
              mt-2
              text-sm
              leading-6
              text-slate-500
            "
        >
          {{
            mensajeEstado ||
            'El enlace para confirmar esta entrega ha vencido.'
          }}
        </p>

        <p
            class="
              mt-5
              text-xs
              leading-5
              text-slate-400
            "
        >
          Solicita al personal de Surtidora Laínez
          un nuevo enlace de recepción.
        </p>
      </div>
    </div>

    <!--
    |--------------------------------------------------------------------------
    | ERROR
    |--------------------------------------------------------------------------
    -->

    <div
        v-else-if="estado !== 'ACTIVA'"
        class="
          flex
          min-h-screen
          items-center
          justify-center
          px-5
          py-10
        "
    >
      <div
          class="
            w-full
            max-w-md
            rounded-3xl
            border
            border-red-200
            bg-white
            p-6
            text-center
            shadow-sm
          "
      >
        <div
            class="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-red-100
              text-red-600
            "
        >
          <UIcon
              name="i-lucide-triangle-alert"
              class="h-8 w-8"
          />
        </div>

        <h1
            class="
              mt-5
              text-xl
              font-black
              text-slate-900
            "
        >
          No pudimos abrir esta orden
        </h1>

        <p
            class="
              mt-2
              text-sm
              leading-6
              text-slate-500
            "
        >
          {{
            mensajeEstado ||
            'El enlace no es válido o la orden ya no está disponible.'
          }}
        </p>
      </div>
    </div>

    <!--
    |--------------------------------------------------------------------------
    | ORDEN ACTIVA
    |--------------------------------------------------------------------------
    -->

    <template
        v-else-if="
          estado === 'ACTIVA' &&
          orden
        "
    >
      <!-- HEADER -->

      <OrdenEntregaHeader
          :codigo="orden.orden.codigo"
          :cliente="orden.cliente.nombre"
      />

      <!-- CONTENIDO -->

      <main
          class="
            mx-auto
            w-full
            max-w-2xl
            px-4
            pb-16
          "
      >
        <!-- INFORMACIÓN -->

        <OrdenEntregaInfo
            :fecha="fechaEntrega"
            :direccion="direccionCompleta"
            :sucursal="orden.sucursal.nombre"
        />

        <!-- ESTADO DE LA ENTREGA -->

        <OrdenEntregaEstado
            :finalizada="entregaFinalizada"
        />

        <!--
        |--------------------------------------------------------------------------
        | PROGRESO
        |--------------------------------------------------------------------------
        -->

        <section
            class="
              mt-8
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-4
              shadow-sm
            "
        >
          <div
              class="
                flex
                items-center
                justify-between
                gap-4
              "
          >
            <div>
              <div
                  class="
                    text-[9px]
                    font-black
                    tracking-[0.12em]
                    text-slate-400
                  "
              >
                REVISIÓN DE PRODUCTOS
              </div>

              <div
                  class="
                    mt-1
                    text-sm
                    font-bold
                    text-slate-800
                  "
              >
                {{
                  cantidadArticulosProcesados
                }}
                de
                {{
                  orden.articulos.length
                }}
                procesados
              </div>
            </div>

            <div
                class="
                  text-lg
                  font-black
                  text-slate-900
                "
            >
              {{ progreso }}%
            </div>
          </div>

          <div
              class="
                mt-3
                h-2
                overflow-hidden
                rounded-full
                bg-slate-100
              "
          >
            <div
                class="
                  h-full
                  rounded-full
                  bg-emerald-600
                  transition-all
                  duration-300
                "
                :style="{
                  width: `${progreso}%`
                }"
            />
          </div>
        </section>

        <!--
        |--------------------------------------------------------------------------
        | ARTÍCULOS
        |--------------------------------------------------------------------------
        -->

        <OrdenEntregaArticulos
            :articulos="orden.articulos"
            :verificaciones="verificaciones"
            :get-revision="getRevision"
            :cantidad-checks="cantidadChecks"
            :articulo-revisado="articuloRevisado"
            @toggle="
      (
        articulo,
        index,
        key
      ) => toggleCheck(
        articulo,
        index,
        key
      )
    "
            @recibir="
      (
        articulo,
        index
      ) => recibirArticulo(
        articulo,
        index
      )
    "
            @no-recibir="
      (
        articulo,
        index
      ) => reportarNoRecepcion(
        articulo,
        index
      )
    "
            @cancelar-no-recibir="
      (
        articulo,
        index
      ) => cancelarNoRecepcion(
        articulo,
        index
      )
    "
            @volver-pendiente="
      (
        articulo,
        index
      ) => volverArticuloPendiente(
        articulo,
        index
      )
    "
        />

        <!--
        |--------------------------------------------------------------------------
        | RECEPTOR
        |--------------------------------------------------------------------------
        -->

        <OrdenEntregaReceptor
            :entrega-finalizada="
              entregaFinalizada
            "
            :todos-procesados="
              todosProcesados
            "
            :hay-incidencias="
              hayArticulosNoRecibidos
            "
            :nombre="
              nombreRecibe
            "
            :identidad="
              identidadRecibe
            "
            :relacion="
              relacionCliente
            "
            :acepta-declaracion="
              aceptaDeclaracion
            "
            :firma-data="
              firmaData
            "
            :puede-confirmar="
              puedeConfirmar
            "
            :guardando="
              guardandoRecepcion
            "
            :error="
              errorConfirmacion
            "
            @update:nombre="
              nombreRecibe = $event
            "
            @update:identidad="
              identidadRecibe = $event
            "
            @update:relacion="
              relacionCliente = $event
            "
            @update:acepta-declaracion="
              aceptaDeclaracion = $event
            "
            @abrir-declaracion="
              declaracionAbierta = true
            "
            @abrir-firma="
              abrirFirma
            "
            @confirmar="
              confirmarRecepcion
            "
        />

        <!-- FOOTER -->

        <footer
            class="
              pb-6
              pt-10
              text-center
            "
        >
          <div
              class="
                flex
                items-center
                justify-center
                gap-1.5
                text-[10px]
                text-slate-400
              "
          >
            <UIcon
                name="i-lucide-lock-keyhole"
                class="h-3.5 w-3.5"
            />

            Confirmación protegida
          </div>

          <div
              class="
                mt-1
                text-[9px]
                text-slate-300
              "
          >
            Surtidora Laínez
          </div>
        </footer>
      </main>

      <!--
      |--------------------------------------------------------------------------
      | DECLARACIÓN
      |--------------------------------------------------------------------------
      -->

      <OrdenEntregaDeclaracionModal
          v-model="declaracionAbierta"
      />

      <!--
      |--------------------------------------------------------------------------
      | FIRMA
      |--------------------------------------------------------------------------
      -->

      <OrdenEntregaFirmaModal
          v-model="firmaAbierta"
          :canvas="firmaCanvas"
          :tiene-trazos="
            firmaTieneTrazos
          "
          @update:canvas="
            firmaCanvas = $event
          "
          @iniciar="
            iniciarFirma
          "
          @dibujar="
            dibujarFirma
          "
          @terminar="
            terminarFirma
          "
          @limpiar="
            limpiarFirma
          "
          @guardar="
            guardarFirma
          "
      />
    </template>
  </div>
</template>
