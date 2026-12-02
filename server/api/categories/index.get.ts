import type { CategoriesResponse } from '~/types/category'

export default defineEventHandler(async (): Promise<CategoriesResponse> =>{
    return await nestWebApi<CategoriesResponse>('/categorias')
})
