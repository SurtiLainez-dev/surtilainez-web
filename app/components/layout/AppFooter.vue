<script setup lang="ts">
const anio = new Intl.DateTimeFormat('es-HN', { year: 'numeric', timeZone: 'America/Tegucigalpa' }).format(new Date())
</script>

<template>
  <footer class="bg-[var(--lainez-navy)] py-4 text-center text-sm text-white/90">
    <AppContainer>© {{ anio }} Surtidora Laínez. Todos los derechos reservados.</AppContainer>
  </footer>
</template>
