<template>
  <nav class="hidden border-y border-gray-100 bg-white lg:block" aria-label="Menú principal">
    <AppContainer class="flex min-h-[60px] items-center justify-center gap-8 text-sm font-medium text-gray-700">
      <AppCategoriesMenu />
      <NuxtLink to="/productos" class="hover:text-[var(--lainez-blue)]">Catálogo</NuxtLink>
      <NuxtLink to="/utilidades" class="hover:text-[var(--lainez-blue)]">Utilidades</NuxtLink>
      <NuxtLink to="/surti-credito" class="hover:text-[var(--lainez-blue)]">Surti Créditos</NuxtLink>
      <NuxtLink to="/#promociones" class="hover:text-[var(--lainez-blue)]">Promociones</NuxtLink>
      <NuxtLink to="/blog" class="hover:text-[var(--lainez-blue)]">Blog</NuxtLink>
    </AppContainer>
  </nav>
</template>
