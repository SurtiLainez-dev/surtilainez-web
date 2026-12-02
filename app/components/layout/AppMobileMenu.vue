<script setup lang="ts">
const ui = useUiStore()
const categorias = useCategoriesStore()
watch(() => ui.mobileMenu, abierto => {
  if (abierto) categorias.cargar()
})
</script>

<template>
  <USlideover v-model:open="ui.mobileMenu" side="left" title="Menú">
    <template #body>
      <nav class="grid gap-2 text-gray-800" aria-label="Menú móvil">
        <NuxtLink to="/productos" class="rounded-lg px-3 py-3 hover:bg-gray-100" @click="ui.closeMobileMenu">Catálogo</NuxtLink>
        <NuxtLink to="/utilidades" class="rounded-lg px-3 py-3 font-semibold hover:bg-gray-100" @click="ui.closeMobileMenu">Utilidades</NuxtLink>
        <NuxtLink to="/utilidades/garantias/nueva" class="rounded-lg px-3 py-3 hover:bg-gray-100" @click="ui.closeMobileMenu">Nueva ficha de garantía</NuxtLink>
        <NuxtLink to="/utilidades/validar-recibo" class="rounded-lg px-3 py-3 hover:bg-gray-100" @click="ui.closeMobileMenu">Validar recibo</NuxtLink>
        <NuxtLink to="/surti-credito" class="rounded-lg px-3 py-3 hover:bg-gray-100" @click="ui.closeMobileMenu">Surti Créditos</NuxtLink>
        <NuxtLink to="/#promociones" class="rounded-lg px-3 py-3 hover:bg-gray-100" @click="ui.closeMobileMenu">Promociones</NuxtLink>
        <NuxtLink to="/blog" class="rounded-lg px-3 py-3 hover:bg-gray-100" @click="ui.closeMobileMenu">Blog</NuxtLink>
        <details v-if="categorias.categories.length" class="border-t border-gray-200 px-3 py-3">
          <summary class="cursor-pointer font-semibold">Categorías</summary>
          <NuxtLink to="/categorias" class="block py-3 text-[var(--lainez-blue)]" @click="ui.closeMobileMenu">Ver todas</NuxtLink>
          <NuxtLink v-for="item in categorias.categories" :key="item.id" :to="'/categorias/' + item.codigo" class="block py-3" @click="ui.closeMobileMenu">{{ item.nombre }}</NuxtLink>
        </details>
      </nav>
    </template>
  </USlideover>
</template>
