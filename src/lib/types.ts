export type EstadoLectura = 'Leído' | 'Leyendo' | 'Pendiente' | 'Abandonado'
export type FormatoLectura = 'Física' | 'Digital'
export type ProcedenciaLibro = 'Casa de mis papás' | 'Regalado' | 'Comprado'

export interface Libro {
  id: string
  user_id: string
  google_books_id: string | null
  titulo: string
  autores: string[] | null
  editorial: string | null
  fecha_publicacion: string | null
  paginas: number | null
  paginas_leidas: number | null
  portada_url: string | null
  isbn: string | null
  estado: EstadoLectura
  puntuacion: number | null
  resumen_analisis: string | null
  escena_memorable: string | null
  estanteria_personal: string | null
  personaje_favorito: string | null
  citas_destacadas: string | null
  anio_lectura: number | null
  mes_lectura: number | null
  formato: FormatoLectura | null
  procedencia: ProcedenciaLibro | null
  created_at: string
  updated_at: string
}

export interface MomentoLectura {
  id: string
  user_id: string
  libro_id: string
  etapa: 'durante' | 'despues'
  ocurrido_el: string
  texto: string
  created_at: string
}

// Resultado crudo de la API de Google Books, ya normalizado
export interface GoogleBookResult {
  google_books_id: string
  titulo: string
  autores: string[]
  editorial: string | null
  fecha_publicacion: string | null
  paginas: number | null
  portada_url: string | null
  isbn: string | null
}

export type BookMetadata = Omit<GoogleBookResult, 'google_books_id'> & {
  google_books_id: string | null
}
