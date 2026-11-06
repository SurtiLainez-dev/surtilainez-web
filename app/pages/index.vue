<script setup lang="ts">
import HomeHero from '../components/home/HomeHero.vue'
import HomeCategories from '../components/home/HomeCategories.vue'

useSeoMeta({
  title: 'Surtidora Laínez',
  description: 'Muebles, electrodomésticos, tecnología y motocicletas para tu hogar.'
})
</script>

<template>
  <div>
    <HomeHero />
<!--    <HomeCategories />-->
  </div>
</template>
