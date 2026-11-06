export interface Subcategory {
    id: number
    nombre: string
    codigo: number
    familia_articulo_id: number
    img: string | null
}

export interface Category {
    id: number
    nombre: string
    codigo: number
    img: string | null
    subcategorias: Subcategory[]
}

export interface CategoriesResponse {
    ok: boolean
    data: Category[]
}
