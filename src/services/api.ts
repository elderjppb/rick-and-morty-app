import type {
  ApiResponse,
  Episodio,
  Localizacao,
  Personagem,
  StatusApi,
} from '../types/api'

const BASE_URL = 'https://rickandmortyapi.com/api'

const MENSAGEM_ERRO = 'Não foi possível carregar os dados. Tente novamente.'
const MENSAGEM_ERRO_PERSONAGENS = 'Não foi possível carregar os personagens.'

function respostaVazia<T>(): ApiResponse<T> {
  return {
    info: { count: 0, pages: 0, next: null, prev: null },
    results: [],
  }
}

async function buscarLista<T>(url: string): Promise<ApiResponse<T>> {
  try {
    const resposta = await fetch(url)

    if (resposta.status === 404) {
      return respostaVazia<T>()
    }

    if (!resposta.ok) {
      throw new Error(MENSAGEM_ERRO)
    }

    return await resposta.json()
  } catch {
    throw new Error(MENSAGEM_ERRO)
  }
}

interface FiltroPersonagens {
  page: number
  name?: string
  status?: StatusApi | ''
}

export function getPersonagens({ page, name, status }: FiltroPersonagens) {
  const params = new URLSearchParams({ page: String(page) })
  if (name) params.set('name', name)
  if (status) params.set('status', status)
  return buscarLista<Personagem>(`${BASE_URL}/character?${params}`)
}

interface FiltroEpisodios {
  page: number
  season?: string
}

export function getEpisodios({ page, season }: FiltroEpisodios) {
  const params = new URLSearchParams({ page: String(page) })
  if (season) params.set('episode', season)
  return buscarLista<Episodio>(`${BASE_URL}/episode?${params}`)
}

interface FiltroLocalizacoes {
  page: number
  type?: string
}

export function getLocalizacoes({ page, type }: FiltroLocalizacoes) {
  const params = new URLSearchParams({ page: String(page) })
  if (type) params.set('type', type)
  return buscarLista<Localizacao>(`${BASE_URL}/location?${params}`)
}

export async function getPersonagensPorIds(
  ids: number[],
): Promise<Personagem[]> {
  if (ids.length === 0) return []

  try {
    const resposta = await fetch(`${BASE_URL}/character/${ids.join(',')}`)

    if (!resposta.ok) {
      throw new Error(MENSAGEM_ERRO_PERSONAGENS)
    }

    const dados = await resposta.json()
    return Array.isArray(dados) ? dados : [dados]
  } catch {
    throw new Error(MENSAGEM_ERRO_PERSONAGENS)
  }
}
