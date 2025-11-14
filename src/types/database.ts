// Tipos para la base de datos Sakila
// Puedes modificar estos tipos según tu tabla específica

export interface Actor {
  actor_id: number
  first_name: string
  last_name: string
  last_update: string
}

export interface NewActor {
  first_name: string
  last_name: string
}

export interface UpdateActor {
  first_name?: string
  last_name?: string
}

// Tipo genérico para respuestas de la API
export interface ApiResponse<T> {
  data: T | null
  error: string | null
  loading: boolean
}