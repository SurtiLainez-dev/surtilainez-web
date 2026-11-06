export const useUiStore = defineStore('ui', () =>{
    const mobileMenu = ref(false)
    const searchOpen = ref(false)

    const openMobileMenu = ()=>{ mobileMenu.value = true }
    const closeMobileMenu = ()=>{ mobileMenu.value = false }
    const openSearch = ()=>{ searchOpen.value = true }
    const closeSearch = ()=>{ searchOpen.value = false }

    return { mobileMenu, searchOpen, openMobileMenu, closeMobileMenu, openSearch, closeSearch }
})
