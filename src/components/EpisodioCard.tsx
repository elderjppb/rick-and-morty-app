import { useState } from 'react'
import type { Episodio, Personagem } from '../types/api'
import { getPersonagensPorIds } from '../services/api'

function extrairIds(urls: string[]): number[] {
  return urls.map((url) => Number(url.split('/').pop())).filter((id) => id > 0)
}

export default function EpisodioCard({ episodio }: { episodio: Episodio }) {
  const [aberto, setAberto] = useState(false)
  const [personagens, setPersonagens] = useState<Personagem[]>([])
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  async function alternarPersonagens() {
    const novoEstado = !aberto
    setAberto(novoEstado)

    if (novoEstado && personagens.length === 0) {
      setCarregando(true)
      setErro('')
      try {
        const dados = await getPersonagensPorIds(extrairIds(episodio.characters))
        setPersonagens(dados)
      } catch {
        setErro('Não foi possível carregar os personagens.')
      } finally {
        setCarregando(false)
      }
    }
  }

  return (
    <article className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 transition hover:border-neutral-700">
      <span className="inline-block rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400">
        {episodio.episode}
      </span>

      <h3 className="mt-3 font-semibold text-neutral-100">{episodio.name}</h3>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-400">
        <span>📅 {episodio.air_date}</span>
        <span>👥 {episodio.characters.length} personagens</span>
        <span># Ep. {episodio.id}</span>
      </div>

      <button
        onClick={alternarPersonagens}
        className="mt-3 text-sm font-medium text-emerald-400 transition hover:text-emerald-300"
      >
        {aberto ? '⌃ Ocultar personagens' : '⌄ Ver personagens'}
      </button>

      {aberto && (
        <div className="mt-3 border-t border-neutral-800 pt-3">
          {carregando ? (
            <p className="text-xs text-neutral-500">Carregando personagens...</p>
          ) : erro ? (
            <p className="text-xs text-red-400">{erro}</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {personagens.map((personagem) => (
                <span
                  key={personagem.id}
                  className="flex items-center gap-1.5 rounded-full bg-neutral-800 py-1 pl-1 pr-3 text-xs text-neutral-200"
                >
                  <img
                    src={personagem.image}
                    alt={personagem.name}
                    className="h-5 w-5 rounded-full object-cover"
                  />
                  {personagem.name}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  )
}
