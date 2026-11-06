import { defineStore } from 'pinia'
import type { Category, CategoriesResponse } from '~/types/category'

export const useCategoriesStore = defineStore('categories', ()=>{
    const categories = ref<Category[]>([])
    const loading = ref(false)
    const loaded = ref(false)

    const cargar = async ()=>{
        if (loaded.value || loading.value) return

        loading.value = true

        try {
            const response = await $fetch<CategoriesResponse>('/api/categories')
            categories.value = response.data || []
            loaded.value = true
        } catch (error) {
            console.error('Error cargando categorías:', error)
        } finally {
            loading.value = false
        }
    }

    return { categories, loading, loaded, cargar }
})
