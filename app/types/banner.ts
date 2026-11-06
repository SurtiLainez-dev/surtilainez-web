export interface Banner {
    id: number
    pre_titulo: string | null
    pre_precio: number | null
    detalle: string | null
    sub_title_1: string | null
    sub_title_2: string | null
    sub_precio: number | null
    btn: number | boolean
    btn_titulo: string | null
    img_back: string | null
    img: string | null
    ruta: string | null
    color: string | null
}

export interface BannersResponse {
    ok: boolean
    data: Banner[]
}
