import type { BannersResponse } from '~/types/banner'

export const useBanners = ()=>{
    // @ts-ignore
    const { data, pending, error, refresh } = useFetch<BannersResponse>('/api/banners', {key: 'home-banners'})

    const banners = computed(() =>data.value?.data || [])

    return { banners, loading: pending, error, refresh }
}
