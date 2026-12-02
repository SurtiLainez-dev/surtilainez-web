import type { ArticuloWeb } from './portada'

export interface CategoriaCatalogo {
  id: number
  codigo: number
  nombre: string
}

export interface CatalogoRespuesta {
  data: ArticuloWeb[]
  total: number
  pagina: number
  paginas: number
  marcas: Array<{ id: string; nombre: string; cantidad: number }>
  familia: CategoriaCatalogo | null
  subcategoria: CategoriaCatalogo | null
}
