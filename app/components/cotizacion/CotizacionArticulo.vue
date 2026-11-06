<script setup lang="ts">
import type { CotizacionArticulo } from '~/types/cotizacion'

const props = defineProps<{
  articulo: CotizacionArticulo
}>()

const emit = defineEmits<{
  (e: 'cotizar'): void
}>()

const fotoSeleccionada = ref(0)

const fotos = computed(() => props.articulo?.fotos || [])

const fotoActual = computed(() => {
  return fotos.value[fotoSeleccionada.value] || null
})

const precioContado = computed(() => {
  const precio = Number(props.articulo?.precio_contado)

  if (!Number.isFinite(precio) || precio <= 0) {
    return null
  }

  return precio
})

const precioContadoFormateado = computed(() => {
  if (precioContado.value === null) {
    return null
  }

  return new Intl.NumberFormat('es-HN', {
    style: 'currency',
    currency: 'HNL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(precioContado.value)
})

const seleccionarFoto = (index: number) => {
  fotoSeleccionada.value = index
}

const cotizar = () => {
  emit('cotizar')
}
</script>

<template>
  <section class="product-page">
    <AppContainer>

      <div class="product-layout">

        <!-- ==========================================
             GALERÍA
        =========================================== -->
        <div class="gallery">

          <div class="main-photo">
            <img
                v-if="fotoActual?.url"
                :src="fotoActual.url"
                :alt="articulo.nombre"
            >

            <div
                v-else
                class="flex h-full flex-col items-center justify-center text-gray-400"
            >
              <UIcon
                  name="i-lucide-image"
                  class="mb-3 size-10"
              />

              <span class="text-sm">
                Imagen no disponible
              </span>
            </div>
          </div>

          <!-- MINIATURAS -->
          <div
              v-if="fotos.length > 1"
              class="thumbnails"
          >
            <button
                v-for="(foto, index) in fotos"
                :key="foto.id"
                type="button"
                class="thumbnail"
                :class="{ active: fotoSeleccionada === index }"
                @click="seleccionarFoto(index)"
            >
              <img
                  :src="foto.url"
                  :alt="foto.detalle || articulo.nombre"
              >
            </button>
          </div>

        </div>

        <!-- ==========================================
             INFORMACIÓN
        =========================================== -->
        <div class="product-info">

          <div class="brand">
            Surtidora Laínez
          </div>

          <h1 class="product-name">
            {{ articulo.nombre }}
          </h1>

          <div
              v-if="articulo.modelo"
              class="model"
          >
            Modelo:
            <strong>{{ articulo.modelo }}</strong>
          </div>

          <!-- PRECIO CONTADO -->
          <div
              v-if="precioContadoFormateado"
              class="cash-price"
          >
            <span class="cash-price-label">
              Precio de contado
            </span>

            <div class="cash-price-value">
              {{ precioContadoFormateado }}
            </div>

            <span class="cash-price-note">
              Precio disponible para compra de contado.
            </span>
          </div>

          <div class="separator" />

          <!-- ==========================================
               FINANCIAMIENTO
          =========================================== -->
          <div class="price-section">

            <div class="price-heading">

              <div class="price-icon">
                <UIcon
                    name="i-lucide-badge-percent"
                    class="size-5"
                />
              </div>

              <div>
                <span class="price-overline">
                  Opciones de financiamiento
                </span>

                <h2>
                  Conoce las promociones de este artículo
                </h2>
              </div>

            </div>

            <p class="price-text">
              Consulta los planes de financiamiento, prima y opciones
              disponibles para este artículo.
            </p>

            <button
                type="button"
                class="quote-button"
                @click="cotizar"
            >
              <span>
                Ver opciones de financiamiento
              </span>

              <UIcon
                  name="i-lucide-arrow-right"
                  class="size-5"
              />
            </button>

            <div class="validation-note">
              <UIcon
                  name="i-lucide-shield-check"
                  class="size-4"
              />

              <span>
                Consulta informativa. Las condiciones finales están sujetas
                a validación.
              </span>
            </div>

          </div>

        </div>

      </div>

    </AppContainer>
  </section>
</template>

<style scoped>
.product-page {
  min-height: calc(100vh - 180px);
  padding: 54px 0 80px;
  background: #ffffff;
}

/* ==========================================================
   LAYOUT
========================================================== */

.product-layout {
  max-width: 1160px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(380px, 0.85fr);
  gap: 70px;
  align-items: center;
}

/* ==========================================================
   GALERÍA
========================================================== */

.gallery {
  min-width: 0;
}

.main-photo {
  height: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #f7f8fa;
  border-radius: 22px;
}

.main-photo img {
  width: 100%;
  height: 100%;
  padding: 38px;
  object-fit: contain;
}

.thumbnails {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 15px;
  overflow-x: auto;
  padding: 2px;
}

.thumbnail {
  width: 66px;
  height: 66px;
  flex: 0 0 auto;
  padding: 5px;
  overflow: hidden;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 11px;
  transition:
      border-color .2s ease,
      box-shadow .2s ease;
}

.thumbnail:hover {
  border-color: #3157ae;
}

.thumbnail.active {
  border-color: #3157ae;
  box-shadow: 0 0 0 2px rgba(49, 87, 174, .1);
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* ==========================================================
   PRODUCTO
========================================================== */

.product-info {
  padding-right: 10px;
}

.brand {
  margin-bottom: 12px;
  color: #3157ae;
  font-size: 14px;
  font-weight: 650;
}

.product-name {
  max-width: 480px;
  color: #111827;
  font-size: 36px;
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -.7px;
}

.model {
  margin-top: 17px;
  color: #7b8190;
  font-size: 15px;
}

.model strong {
  margin-left: 4px;
  color: #4b5563;
  font-weight: 600;
}

/* ==========================================================
   PRECIO CONTADO
========================================================== */

.cash-price {
  margin-top: 28px;
}

.cash-price-label {
  display: block;
  margin-bottom: 4px;
  color: #6b7280;
  font-size: 13px;
  font-weight: 500;
}

.cash-price-value {
  color: #111827;
  font-size: 34px;
  font-weight: 750;
  line-height: 1.1;
  letter-spacing: -.7px;
}

.cash-price-note {
  display: block;
  margin-top: 6px;
  color: #9ca3af;
  font-size: 11px;
}

.separator {
  width: 100%;
  height: 1px;
  margin: 30px 0;
  background: #eceef2;
}

/* ==========================================================
   PRECIO / FINANCIAMIENTO
========================================================== */

.price-section {
  max-width: 460px;
}

.price-heading {
  display: flex;
  align-items: center;
  gap: 14px;
}

.price-icon {
  width: 46px;
  height: 46px;
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  color: #3157ae;
  background: #f0f4ff;
  border-radius: 50%;
}

.price-overline {
  display: block;
  margin-bottom: 3px;
  color: #7b8190;
  font-size: 12px;
  font-weight: 600;
}

.price-heading h2 {
  max-width: 380px;
  color: #171717;
  font-size: 21px;
  font-weight: 700;
  line-height: 1.3;
}

.price-text {
  margin-top: 18px;
  color: #6b7280;
  font-size: 14px;
  line-height: 1.7;
}

.quote-button {
  width: 100%;
  min-height: 54px;
  margin-top: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 0 20px;
  color: #ffffff;
  background: #3157ae;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 650;
  transition:
      background .2s ease,
      transform .2s ease,
      box-shadow .2s ease;
}

.quote-button:hover {
  background: #274991;
  box-shadow: 0 8px 20px rgba(49, 87, 174, .17);
  transform: translateY(-1px);
}

.validation-note {
  margin-top: 18px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: #9ca3af;
  font-size: 11px;
  line-height: 1.55;
}

.validation-note svg {
  flex: 0 0 auto;
  margin-top: 1px;
}

/* ==========================================================
   TABLET
========================================================== */

@media (max-width: 1023px) {
  .product-page {
    padding: 28px 0 60px;
  }

  .product-layout {
    max-width: 720px;
    grid-template-columns: 1fr;
    gap: 34px;
  }

  .product-info {
    padding: 0 12px;
  }

  .price-section {
    max-width: none;
  }
}

/* ==========================================================
   MOBILE
========================================================== */

@media (max-width: 640px) {
  .product-page {
    min-height: auto;
    padding: 14px 0 40px;
    background: #f7f8fa;
  }

  .product-layout {
    display: block;
  }

  .gallery {
    padding: 0 4px;
  }

  .main-photo {
    height: 350px;
    background: #ffffff;
    border: 1px solid #eceef1;
    border-radius: 18px;
  }

  .main-photo img {
    padding: 20px;
  }

  .thumbnails {
    justify-content: flex-start;
    margin-top: 10px;
    padding: 2px 4px;
  }

  .thumbnail {
    width: 57px;
    height: 57px;
    border-radius: 9px;
  }

  .product-info {
    margin-top: 14px;
    padding: 22px 20px 20px;
    background: white;
    border: 1px solid #eceef1;
    border-radius: 18px;
  }

  .brand {
    margin-bottom: 7px;
    font-size: 12px;
  }

  .product-name {
    font-size: 24px;
    line-height: 1.17;
    letter-spacing: -.35px;
  }

  .model {
    margin-top: 9px;
    font-size: 13px;
  }

  .cash-price {
    margin-top: 22px;
  }

  .cash-price-label {
    font-size: 12px;
  }

  .cash-price-value {
    font-size: 29px;
  }

  .cash-price-note {
    margin-top: 5px;
    font-size: 10px;
  }

  .separator {
    margin: 22px 0;
  }

  .price-heading {
    gap: 12px;
    align-items: flex-start;
  }

  .price-icon {
    width: 42px;
    height: 42px;
  }

  .price-overline {
    font-size: 10px;
  }

  .price-heading h2 {
    font-size: 18px;
    line-height: 1.3;
  }

  .price-text {
    margin-top: 14px;
    font-size: 13px;
    line-height: 1.6;
  }

  .quote-button {
    min-height: 53px;
    margin-top: 19px;
    border-radius: 11px;
  }

  .validation-note {
    margin-top: 15px;
    font-size: 10px;
  }
}
</style>
