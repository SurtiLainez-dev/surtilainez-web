<script setup lang="ts">
import type {
  OrdenEntregaArticulo
} from '~/types/orden-entrega'

import type {
  RevisionArticulo,
  RevisionKey
} from '~/composables/ordenes-entrega/useOrdenEntregaRevision'

defineProps<{
  articulos: OrdenEntregaArticulo[]

  verificaciones: Array<{
    key: RevisionKey
    titulo: string
    descripcion: string
    icon: string
  }>

  getRevision: (
      articulo: OrdenEntregaArticulo,
      index: number
  ) => RevisionArticulo

  cantidadChecks: (
      articulo: OrdenEntregaArticulo,
      index: number
  ) => number

  articuloRevisado: (
      articulo: OrdenEntregaArticulo,
      index: number
  ) => boolean
}>()

const emit = defineEmits<{
  (
      e: 'toggle',
      articulo: OrdenEntregaArticulo,
      index: number,
      key: RevisionKey
  ): void

  (
      e: 'recibir',
      articulo: OrdenEntregaArticulo,
      index: number
  ): void

  (
      e: 'no-recibir',
      articulo: OrdenEntregaArticulo,
      index: number
  ): void

  (
      e: 'cancelar-no-recibir',
      articulo: OrdenEntregaArticulo,
      index: number
  ): void

  (
      e: 'volver-pendiente',
      articulo: OrdenEntregaArticulo,
      index: number
  ): void
}>()
</script>

<template>
  <section class="mt-5">
    <OrdenEntregaArticulo
        v-for="(
          articulo,
          index
        ) in articulos"
        :key="
          articulo.remision_articulo_id ||
          `${articulo.articulo_id}-${index}`
        "
        :articulo="articulo"
        :index="index"
        :total="articulos.length"
        :revision="
          getRevision(
            articulo,
            index
          )
        "
        :verificaciones="verificaciones"
        :cantidad-checks="
          cantidadChecks(
            articulo,
            index
          )
        "
        :puede-recibir="
          articuloRevisado(
            articulo,
            index
          )
        "
        @toggle="
          emit(
            'toggle',
            articulo,
            index,
            $event
          )
        "
        @recibir="
          emit(
            'recibir',
            articulo,
            index
          )
        "
        @no-recibir="
          emit(
            'no-recibir',
            articulo,
            index
          )
        "
        @cancelar-no-recibir="
          emit(
            'cancelar-no-recibir',
            articulo,
            index
          )
        "
        @volver-pendiente="
          emit(
            'volver-pendiente',
            articulo,
            index
          )
        "
    />
  </section>
</template>
