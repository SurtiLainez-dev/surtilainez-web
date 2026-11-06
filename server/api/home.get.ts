import type { HomeResponse } from '~/types/api'

export default defineEventHandler(async (): Promise<HomeResponse> =>{
    return await lainezApi<HomeResponse>('/home')
})
