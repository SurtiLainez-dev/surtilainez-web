<script setup lang="ts">
const search = ref('')
const ui = useUiStore()

const searchProduct = ()=>{
  if (!search.value.trim()) return
  navigateTo({ path: '/productos', query: { buscar: search.value.trim() } })
}
</script>

<template>
  <header class="bg-white" >
    <AppContainer  class="flex h-[92px] items-center gap-7">
      <NuxtLink to="/" class="shrink-0">
        <img src="/images/brand/logo-lainez.png" alt="Surtidora Laínez" class="w-[205px] md:w-[230px]">
      </NuxtLink>

      <form class="hidden flex-1 lg:block" @submit.prevent="searchProduct">
        <div class="relative mx-auto max-w-[720px]">
          <input
              v-model="search"
              disabled
              type="search"
              placeholder="¿Qué estás buscando?"
              class="h-[50px] w-full rounded-full border border-gray-300 bg-white px-6 pr-16 text-[15px] outline-none transition placeholder:text-gray-400 focus:border-[var(--lainez-blue)]"
          >

          <button type="submit" class="absolute right-1 top-1 flex h-[42px] w-[52px] items-center justify-center rounded-full bg-[var(--lainez-navy)] text-white transition hover:bg-[var(--lainez-blue)]">
            <UIcon name="i-lucide-search" class="size-5" />
          </button>
        </div>
      </form>

      <div class="ml-auto flex items-center gap-2">
        <button  disabled class="flex size-11 items-center justify-center rounded-full transition hover:bg-gray-100 lg:hidden" @click="ui.openSearch">
          <UIcon name="i-lucide-search" class="size-6" />
        </button>

<!--        <NuxtLink  to="/mi-cuenta" class="flex size-11 items-center justify-center rounded-full transition hover:bg-gray-100" aria-label="Mi cuenta">-->
<!--          <UIcon name="i-lucide-circle-user-round" class="size-6" />-->
<!--        </NuxtLink>-->

<!--        <NuxtLink to="/favoritos" class="hidden size-11 items-center justify-center rounded-full transition hover:bg-gray-100 sm:flex" aria-label="Favoritos">-->
<!--          <UIcon name="i-lucide-heart" class="size-6" />-->
<!--        </NuxtLink>-->

        <button disabled class="flex size-11 items-center justify-center rounded-full transition hover:bg-gray-100 lg:hidden" @click="ui.openMobileMenu">
          <UIcon name="i-lucide-menu" class="size-6" />
        </button>
      </div>
    </AppContainer>
  </header>
</template>
