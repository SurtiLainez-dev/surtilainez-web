<script setup lang="ts">
const abierta =
    defineModel<boolean>({
      required: true
    })
</script>

<template>
  <UModal
      v-model:open="abierta"
      title="Constancia de recepción"
      description="Condiciones de aceptación de la entrega"
  >
    <template #body>
      <div
          class="
            space-y-4
            text-sm
            leading-6
            text-slate-600
          "
      >
        <p>
          Al confirmar esta orden de entrega,
          declaro que he tenido la oportunidad
          de revisar los artículos detallados
          en esta constancia.
        </p>

        <p>
          Los artículos marcados como recibidos
          han sido aceptados después de revisar
          su estado físico, empaque, accesorios,
          modelo, color, número de serie y
          funcionamiento básico cuando corresponda.
        </p>

        <p>
          Si algún artículo presenta un problema
          que impide recibirlo, dicho artículo
          debe quedar marcado como no recibido
          y el motivo debe registrarse antes
          de finalizar esta constancia.
        </p>

        <p>
          Las observaciones y los artículos
          no recibidos registrados forman parte
          de esta constancia de recepción.
        </p>
      </div>
    </template>

    <template #footer>
      <UButton
          block
          size="lg"
          class="justify-center"
          @click="abierta = false"
      >
        Entendido
      </UButton>
    </template>
  </UModal>
</template>
