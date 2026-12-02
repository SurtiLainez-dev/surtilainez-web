import type { PublicacionWeb } from './portada'

export interface RecursoBlog {
  id: string
  tipo: 'foto' | 'pdf'
  nombre: string
  titulo: string
  url: string
  bytes: number
}

export interface ComentarioBlog {
  id: string
  nombre: string
  mensaje: string
  created_at: string
}

export interface DetalleBlog extends PublicacionWeb {
  contenido: string
  recursos: RecursoBlog[]
  productos: Array<{ slug: string; nombre: string; imagen: string | null }>
  ubicacion: { nombre: string; latitud: number; longitud: number } | null
  comentarios_habilitados: boolean
  comentarios?: ComentarioBlog[]
}
