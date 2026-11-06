import type { BannersResponse } from '~/types/banner'

export default defineEventHandler(async (): Promise<BannersResponse> =>{
    return await lainezApi<BannersResponse>('/banners_activos')
})
