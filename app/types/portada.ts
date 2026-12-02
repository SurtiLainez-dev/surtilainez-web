export interface ArticuloWeb {
  slug: string
  nombre: string
  descripcion: string | null
  modelo: string | null
  marca: string | null
  precio: number | null
  precio_anterior: number | null
  imagen: string | null
}

export interface PublicacionWeb {
  slug: string
  titulo: string
  resumen: string | null
  imagen_portada: string | null
  fecha_publicacion: string | null
  created_at: string | null
  tipo: 'NOTICIA' | 'PROMOCION' | 'INFORMATIVO' | 'EVENTO'
}

export interface PublicacionesPagina {
  data: PublicacionWeb[]
  current_page: number
  last_page: number
}

export const tipoPublicacion: Record<PublicacionWeb['tipo'], string> = {
  NOTICIA: 'Noticia', PROMOCION: 'Promoción', INFORMATIVO: 'Consejos', EVENTO: 'Evento',
}
