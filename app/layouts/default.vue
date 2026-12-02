<!--<script setup lang="ts">-->
<!--import AppTopBar from '../components/layout/AppTopBar.vue'-->
<!--import AppHeader from '../components/layout/AppHeader.vue'-->
<!--import AppNavigation from '../components/layout/AppNavigation.vue'-->
<!--</script>-->

<template>
  <div class="flex min-h-screen flex-col bg-white">
    <AppTopBar />
    <AppHeader />
    <AppNavigation />
    <AppMobileMenu />

    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
