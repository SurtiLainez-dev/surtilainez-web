import type { HomeResponse } from '~/types/api'

export const useHome = () =>{
    const { data, pending, error, refresh } = useAsyncData<HomeResponse>('home', () =>$fetch('/api/home'))

    return { home: data, loading: pending, error, refresh }
}
