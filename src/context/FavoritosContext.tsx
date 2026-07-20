import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Personagem } from '../types/api'

interface FavoritosContextValor {
  favoritos: Personagem[]
  total: number
  alternarFavorito: (personagem: Personagem) => void
  removerFavorito: (id: number) => void
  ehFavorito: (id: number) => boolean
}

const CHAVE_STORAGE = 'rickmorty:favoritos'

const FavoritosContext = createContext<FavoritosContextValor | null>(null)

function carregarFavoritos(): Personagem[] {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE)
    const dados = salvo ? JSON.parse(salvo) : []
    return Array.isArray(dados) ? dados : []
  } catch {
    return []
  }
}

function salvarFavoritos(favoritos: Personagem[]) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(favoritos))
  } catch {
    return
  }
}

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useState<Personagem[]>(carregarFavoritos)

  useEffect(() => {
    salvarFavoritos(favoritos)
  }, [favoritos])

  const ehFavorito = useCallback(
    (id: number) => favoritos.some((personagem) => personagem.id === id),
    [favoritos],
  )

  const alternarFavorito = useCallback((personagem: Personagem) => {
    setFavoritos((atuais) =>
      atuais.some((item) => item.id === personagem.id)
        ? atuais.filter((item) => item.id !== personagem.id)
        : [...atuais, personagem],
    )
  }, [])

  const removerFavorito = useCallback((id: number) => {
    setFavoritos((atuais) => atuais.filter((item) => item.id !== id))
  }, [])

  const valor = useMemo(
    () => ({
      favoritos,
      total: favoritos.length,
      alternarFavorito,
      removerFavorito,
      ehFavorito,
    }),
    [favoritos, alternarFavorito, removerFavorito, ehFavorito],
  )

  return <FavoritosContext.Provider value={valor}>{children}</FavoritosContext.Provider>
}

export function useFavoritos() {
  const contexto = useContext(FavoritosContext)
  if (!contexto) {
    throw new Error('useFavoritos precisa estar dentro de FavoritosProvider')
  }
  return contexto
}
