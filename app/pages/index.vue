<script setup lang="ts">
useSeoMeta({
  title: 'Surtidora Laínez',
  description: 'Muebles, electrodomésticos, tecnología y motocicletas para tu hogar.',
})
</script>

<template>
  <div>
    <div id="promociones"><HomeHero /></div>
    <div class="bg-[var(--lainez-background)] pb-8">
      <HomeProducts />
      <HomeBlog />
    </div>
  </div>
</template>
