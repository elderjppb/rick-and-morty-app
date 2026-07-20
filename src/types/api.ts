export type StatusApi = 'alive' | 'dead' | 'unknown'

export interface Info {
  count: number
  pages: number
  next: string | null
  prev: string | null
}

export interface ApiResponse<T> {
  info: Info
  results: T[]
}

export interface Personagem {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  species: string
  type: string
  gender: string
  image: string
  episode: string[]
}

export interface Episodio {
  id: number
  name: string
  air_date: string
  episode: string
  characters: string[]
}

export interface Localizacao {
  id: number
  name: string
  type: string
  dimension: string
  residents: string[]
}
