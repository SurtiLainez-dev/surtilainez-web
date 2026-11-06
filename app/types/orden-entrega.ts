export type EstadoOrdenEntregaPublica =
    | 'ACTIVA'
    | 'COMPLETADA'
    | 'EXPIRADO'
    | 'REVOCADO'
    | 'INVALIDO'
    | 'NO_ENCONTRADA'


export interface OrdenEntregaArticulo {
    articulo_id: number

    remision_articulo_id: number | null

    codigo: string | null

    nombre: string

    marca: string | null

    modelo: string | null

    cantidad: number

    serie: string | null
}


export interface OrdenEntregaInformacion {
    codigo: string
    fecha_programada: string | null
    entregado_at: string | null
    expira_at: string | null
}


export interface OrdenEntregaCliente {
    nombre: string | null
}


export interface OrdenEntregaSucursal {
    nombre: string | null
}


export interface OrdenEntregaDireccion {
    colonia: string | null

    ciudad: string | null

    municipio: string | null

    departamento: string | null
}


export interface OrdenEntregaPublica {
    orden: OrdenEntregaInformacion

    cliente: OrdenEntregaCliente

    sucursal: OrdenEntregaSucursal

    direccion: OrdenEntregaDireccion

    articulos: OrdenEntregaArticulo[]
}


export interface OrdenEntregaResponse {
    ok: boolean

    estado: EstadoOrdenEntregaPublica

    message?: string

    data?: OrdenEntregaPublica
}
