export const formatLempiras = (value: number | string | null | undefined): string =>{
    const amount = Number(value || 0)

    return new Intl.NumberFormat('es-HN', {
        style: 'currency',
        currency: 'HNL',
        minimumFractionDigits: 2
    }).format(amount)
}
