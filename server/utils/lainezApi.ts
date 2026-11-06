interface LainezApiOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
    query?: Record<string, any>
    body?: any
}

export const lainezApi = async <T>(
    url: string,
    options: LainezApiOptions = {}
): Promise<T> => {
    const config = useRuntimeConfig()

    return await $fetch<T>(
        `${config.lainezApiUrl}${url}`,
        {
            method: options.method || 'GET',

            query: options.query,

            body: options.body,

            headers: {
                Accept: 'application/json',

                'X-Lainez-Key':
                config.lainezApiKey
            }
        }
    )
}
