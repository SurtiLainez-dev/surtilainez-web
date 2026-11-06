<script setup lang="ts">
const categories = [
  { name: 'Salas', image: '/images/categories/salas.png', to: '/categorias/salas' },
  { name: 'Dormitorios', image: '/images/categories/dormitorios.png', to: '/categorias/dormitorios' },
  { name: 'Comedores', image: '/images/categories/comedor.png', to: '/categorias/comedores' },
  { name: 'Televisores', image: '/images/categories/televisores.png', to: '/categorias/televisores' },
  { name: 'Línea Blanca', image: '/images/categories/linea-blanca.png', to: '/categorias/linea-blanca' },
  { name: 'Motocicletas', image: '/images/categories/motos.png', to: '/categorias/motocicletas' }
]
</script>

<template>
  <section class="bg-white py-12 md:py-16">
    <AppContainer>
      <div class="mb-9 flex items-end justify-between">
        <div>
          <p class="text-sm font-medium text-[var(--lainez-blue)]">Encuentra lo que necesitas</p>
          <h2 class="mt-1 text-2xl font-semibold tracking-tight text-gray-950 md:text-3xl">Compra por departamento</h2>
        </div>

        <NuxtLink to="/productos" class="hidden text-sm font-medium text-gray-600 transition hover:text-[var(--lainez-blue)] sm:block">
          Ver todos →
        </NuxtLink>
      </div>

      <div class="grid grid-cols-3 gap-5 md:grid-cols-6 md:gap-7">
        <NuxtLink v-for="category in categories" :key="category.name" :to="category.to" class="group text-center">
          <div class="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-[#f5f6f7] p-4 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
            <img :src="category.image" :alt="category.name" class="size-full object-contain transition duration-300 group-hover:scale-105">
          </div>

          <div class="mt-3 text-sm font-medium text-gray-800 md:text-[15px]">
            {{ category.name }}
          </div>
        </NuxtLink>
      </div>
    </AppContainer>
  </section>
</template>
