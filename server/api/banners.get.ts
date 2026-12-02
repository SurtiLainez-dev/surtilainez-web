import type { BannersResponse } from '~/types/banner'

export default defineEventHandler(async (): Promise<BannersResponse> =>{
    return await nestWebApi<BannersResponse>('/banners_activos')
})
