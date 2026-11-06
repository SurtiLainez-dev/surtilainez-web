<template>
  <div class="min-h-screen bg-gray-50">
    <PortalHeader />
    <div class="flex">
      <PortalSidebar />
      <main class="min-w-0 flex-1">
        <slot />
      </main>
    </div>
  </div>
</template>
