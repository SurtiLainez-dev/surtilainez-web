export interface CotizacionArticulo {
    slug: string
    nombre: string
    modelo: string | null
    precio_contado?: number | null
    descripcion?: string | null
    foto_principal?: string | null
    fotos?: CotizacionFoto[]
}

export interface CotizacionFoto {
    id?: number
    url: string
    detalle?: string | null
    color?: string | null
    isPrincipal?: boolean
}

export interface CotizacionCliente {
    nombre: string
    apellido: string
    telefono: string | null
    codigo_pais?: string | null
}

export interface CotizacionPlan {
    ref: string
    nombre: string
    descripcion?: string | null
}

export interface CotizacionCondicionesPlan {
    id: number
    nombre: string

    tipo: 'CREDITO' | 'CONTADO_CUOTAS' | string
    metodo_calculo:
        | 'INTERES_SIMPLE'
        | 'CUOTA_NIVELADA'
        | 'SIN_INTERES'
        | string

    precio_base: number

    plazo_meses: number
    plazo_minimo: number
    plazo_maximo: number
    cantidad_pagos: number

    prima_requerida: boolean
    tipo_prima: string | null

    prima_sugerida: number
    prima_minima: number
    prima_porcentaje: number

    cuota_sugerida: number

    aplica_interes: boolean
    tasa_interes: number

    primer_pago_es_prima: boolean
}

export interface CotizacionResultado {
    prima: number
    meses: number
    cuota: number
    total_credito?: number
    aplica_sin_precalificacion?: boolean
    limite_disponible?: number | null
}

export interface CotizacionSesion {
    token: string
    expires_in: number
    articulo: CotizacionArticulo
}

export type CotizacionPaso =
    | 'ARTICULO'
    | 'IDENTIDAD'
    | 'DATOS_CLIENTE'
    | 'PLANES'
    | 'CONDICIONES'
    | 'RESULTADO'
    | 'PRECALIFICACION'
