import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Info, Personagem, StatusApi } from '../types/api'
import { getPersonagens } from '../services/api'
import PersonagemCard from '../components/PersonagemCard'
import FiltroPills from '../components/FiltroPills'
import Paginacao from '../components/Paginacao'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'

const filtrosStatus: { valor: StatusApi | ''; label: string }[] = [
  { valor: '', label: 'Todos' },
  { valor: 'alive', label: 'Vivo' },
  { valor: 'dead', label: 'Morto' },
  { valor: 'unknown', label: 'Desconhecido' },
]

export default function Personagens() {
  const [personagens, setPersonagens] = useState<Personagem[]>([])
  const [info, setInfo] = useState<Info | null>(null)
  const [pagina, setPagina] = useState(1)
  const [status, setStatus] = useState<StatusApi | ''>('')
  const [termo, setTermo] = useState('')
  const [busca, setBusca] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [recarga, setRecarga] = useState(0)

  const campoBusca = useRef<HTMLInputElement>(null)

  useEffect(() => {
    campoBusca.current?.focus()
  }, [])

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro('')

    getPersonagens({ page: pagina, name: termo, status })
      .then((resposta) => {
        if (!ativo) return
        setPersonagens(resposta.results)
        setInfo(resposta.info)
      })
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))

    return () => {
      ativo = false
    }
  }, [pagina, termo, status, recarga])

  function pesquisar(evento: FormEvent) {
    evento.preventDefault()
    setPagina(1)
    setTermo(busca.trim())
  }

  function selecionarStatus(valor: string) {
    setPagina(1)
    setStatus(valor as StatusApi | '')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Personagens</h1>
        <p className="mt-1 text-neutral-400">
          Explore todos os personagens do universo Rick and Morty
        </p>
      </div>

      <form onSubmit={pesquisar} className="flex gap-3">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500">
            🔍
          </span>
          <input
            ref={campoBusca}
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome..."
            className="w-full rounded-lg border border-neutral-800 bg-neutral-900 py-3 pl-10 pr-4 text-neutral-100 outline-none transition focus:border-emerald-500/50"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-neutral-950 transition hover:bg-emerald-400"
        >
          Buscar
        </button>
      </form>

      <FiltroPills opcoes={filtrosStatus} valor={status} aoSelecionar={selecionarStatus} />

      {carregando ? (
        <Loading />
      ) : erro ? (
        <MensagemErro mensagem={erro} aoTentarNovamente={() => setRecarga((r) => r + 1)} />
      ) : personagens.length === 0 ? (
        <p className="py-24 text-center text-neutral-400">
          Nenhum personagem encontrado.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {personagens.map((personagem) => (
              <PersonagemCard key={personagem.id} personagem={personagem} />
            ))}
          </div>

          <Paginacao
            paginaAtual={pagina}
            totalPaginas={info?.pages ?? 1}
            aoAnterior={() => setPagina((p) => Math.max(1, p - 1))}
            aoProxima={() => setPagina((p) => Math.min(info?.pages ?? 1, p + 1))}
          />
        </>
      )}
    </div>
  )
}
