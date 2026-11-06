<!--<script setup lang="ts">-->
<!--import AppTopBar from '../components/layout/AppTopBar.vue'-->
<!--import AppHeader from '../components/layout/AppHeader.vue'-->
<!--import AppNavigation from '../components/layout/AppNavigation.vue'-->
<!--</script>-->

<template>
  <div class="min-h-screen bg-white">
    <AppTopBar />
    <AppHeader />
    <AppNavigation />

    <main>
      <slot />
    </main>
  </div>
</template>
