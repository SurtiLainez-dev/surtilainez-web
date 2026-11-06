<script setup lang="ts">
import AppCategoriesMenu from './AppCategoriesMenu.vue'

interface MenuItem {
  label: string
  to: string
}

interface MenuGroup {
  title: string
  items: MenuItem[]
}

interface Department {
  label: string
  to: string
  groups: MenuGroup[]
  image?: string
}

const activeDepartment = ref<string | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | null = null

const departments: Department[] = [
  {
    label: 'Gestion de Clientes',
    to: '/',
    image: null,
    groups: [
      {
        title: 'Garantias',
        items: [
          { label: 'Iniciar Proceso', to: '/categorias/juegos-de-sala' },
          { label: 'Estado de Ficha', to: '/categorias/sofas' },
        ]
      },
      {
        title: 'Otras Gestiones',
        items: [
          { label: 'Estado de Placa', to: '/categorias/camas' },
          { label: 'Solicitar Permiso Para Circular sin Placa', to: '/categorias/roperos' },
          { label: 'Solicitar Constancia de Estado de Cuenta', to: '/categorias/gaveteros' },
          { label: 'Validar Qr de Recibos', to: '/categorias/gaveteros' },
          { label: 'Crear Solicitúd de Traspaso', to: '/categorias/gaveteros' },
        ]
      },
      {
        title: 'Equipo de Surti Lainez',
        items: [
          { label: 'Iniciar Proceso de Empleo', to: '/categorias/comedores' }
        ]
      }
    ]
  },
  // {
  //   label: 'Línea Blanca',
  //   to: '/categorias/linea-blanca',
  //   image: '/images/menu/linea-blanca.webp',
  //   groups: [
  //     {
  //       title: 'Refrigeración',
  //       items: [
  //         { label: 'Refrigeradoras', to: '/categorias/refrigeradoras' },
  //         { label: 'Congeladores', to: '/categorias/congeladores' }
  //       ]
  //     },
  //     {
  //       title: 'Cocina',
  //       items: [
  //         { label: 'Estufas', to: '/categorias/estufas' },
  //         { label: 'Microondas', to: '/categorias/microondas' }
  //       ]
  //     },
  //     {
  //       title: 'Lavado',
  //       items: [
  //         { label: 'Lavadoras', to: '/categorias/lavadoras' },
  //         { label: 'Secadoras', to: '/categorias/secadoras' }
  //       ]
  //     }
  //   ]
  // },
  // {
  //   label: 'Tecnología',
  //   to: '/categorias/tecnologia',
  //   image: '/images/menu/tecnologia.webp',
  //   groups: [
  //     {
  //       title: 'Televisores',
  //       items: [
  //         { label: 'Smart TV', to: '/categorias/smart-tv' },
  //         { label: 'Samsung', to: '/marcas/samsung' },
  //         { label: 'LG', to: '/marcas/lg' }
  //       ]
  //     },
  //     {
  //       title: 'Audio',
  //       items: [
  //         { label: 'Barras de sonido', to: '/categorias/barras-de-sonido' },
  //         { label: 'Equipos de sonido', to: '/categorias/equipos-de-sonido' }
  //       ]
  //     }
  //   ]
  // },
  // {
  //   label: 'Motocicletas',
  //   to: '/categorias/motocicletas',
  //   image: '/images/menu/motocicletas.webp',
  //   groups: [
  //     {
  //       title: 'Motocicletas',
  //       items: [
  //         { label: 'Trabajo', to: '/categorias/motos-trabajo' },
  //         { label: 'Deportivas', to: '/categorias/motos-deportivas' },
  //         { label: 'Automáticas', to: '/categorias/motos-automaticas' },
  //         { label: 'Semi-automáticas', to: '/categorias/motos-semi-automaticas' }
  //       ]
  //     },
  //     {
  //       title: 'Otros',
  //       items: [
  //         { label: 'Tricimotos', to: '/categorias/tricimotos' },
  //         { label: 'Cuatrimotos', to: '/categorias/cuatrimotos' },
  //         { label: 'Cascos', to: '/categorias/cascos' }
  //       ]
  //     }
  //   ]
  // }
]

const activeMenu = computed(() =>departments.find(item =>item.label === activeDepartment.value) || null)

const openMenu = (label: string)=>{
  if (closeTimer) clearTimeout(closeTimer)
  activeDepartment.value = label
}

const scheduleClose = ()=>{
  closeTimer = setTimeout(() =>{ activeDepartment.value = null }, 150)
}

const cancelClose = ()=>{
  if (closeTimer) clearTimeout(closeTimer)
}
</script>

<template>
  <div class="relative hidden lg:block" @mouseleave="scheduleClose">
    <nav class="border-y border-gray-100 bg-white">
      <AppContainer class="flex h-[54px] items-center">
<!--        <AppCategoriesMenu />-->

        <div class="flex h-full flex-1 items-center justify-center gap-8">
          <NuxtLink
              v-for="department in departments"
              :key="department.label"
              :to="department.to"
              class="flex h-full items-center gap-1.5 whitespace-nowrap text-[14px] font-medium transition"
              :class="activeDepartment === department.label ? 'text-[var(--lainez-blue)]' : 'text-gray-700 hover:text-[var(--lainez-blue)]'"
              @mouseenter="openMenu(department.label)"
          >
            {{ department.label }}
            <UIcon name="i-lucide-chevron-down" class="size-3.5 transition" :class="{ 'rotate-180': activeDepartment === department.label }" />
          </NuxtLink>

          <NuxtLink to="/" class="flex h-full items-center whitespace-nowrap text-[14px] font-medium text-gray-700 transition hover:text-[var(--lainez-blue)]">Surti Creditos</NuxtLink>
          <NuxtLink to="/" class="flex h-full items-center whitespace-nowrap text-[14px] font-medium text-gray-700 transition hover:text-[var(--lainez-blue)]">Promociones</NuxtLink>
<!--          <NuxtLink to="/promociones" class="flex h-full items-center whitespace-nowrap text-[14px] font-medium text-gray-700 transition hover:text-[var(&#45;&#45;lainez-blue)]">Promociones</NuxtLink>-->
<!--          <NuxtLink to="/sucursales" class="flex h-full items-center whitespace-nowrap text-[14px] font-medium text-gray-700 transition hover:text-[var(&#45;&#45;lainez-blue)]">Sucursales</NuxtLink>-->
        </div>
      </AppContainer>
    </nav>

    <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="-translate-y-2 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="translate-y-0 opacity-100"
        leave-to-class="-translate-y-2 opacity-0"
    >
      <div
          v-if="activeMenu"
          class="absolute left-0 top-full z-50 w-full border-b border-gray-200 bg-white shadow-xl"
          @mouseenter="cancelClose"
          @mouseleave="scheduleClose"
      >
        <AppContainer class="py-9">
          <div class="grid grid-cols-[1fr_310px] gap-12">
            <div>
              <div class="mb-7 flex items-center justify-between border-b border-gray-100 pb-4">
                <h3 class="text-xl font-semibold text-gray-950">{{ activeMenu.label }}</h3>
<!--                <NuxtLink :to="activeMenu.to" class="text-sm font-medium text-[var(&#45;&#45;lainez-blue)] hover:underline">Ver todo →</NuxtLink>-->
              </div>

              <div class="grid grid-cols-3 gap-x-12 gap-y-8">
                <div v-for="group in activeMenu.groups" :key="group.title">
                  <h4 class="mb-3 text-sm font-semibold text-gray-950">{{ group.title }}</h4>

                  <div class="flex flex-col gap-2.5">
                    <NuxtLink
                        v-for="item in group.items"
                        :key="item.to"
                        :to="item.to"
                        class="text-sm text-gray-500 transition hover:translate-x-1 hover:text-[var(--lainez-blue)]"
                    >
                      {{ item.label }}
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>

<!--            <NuxtLink :to="activeMenu.to" class="group relative min-h-[230px] overflow-hidden rounded-2xl bg-gray-100">-->
<!--              <img v-if="activeMenu.image" :src="activeMenu.image" :alt="activeMenu.label" class="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105">-->
<!--              <div class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />-->

<!--              <div class="absolute bottom-0 left-0 p-6 text-white">-->
<!--                <div class="text-xl font-semibold">{{ activeMenu.label }}</div>-->
<!--                <div class="mt-1 text-sm text-white/80">Explorar colección →</div>-->
<!--              </div>-->
<!--            </NuxtLink>-->
          </div>
        </AppContainer>
      </div>
    </Transition>
  </div>
</template>
