import type { HomeResponse } from '~/types/api'

export default defineEventHandler(async (): Promise<HomeResponse> =>{
    return await nestWebApi<HomeResponse>('/home')
})
