import { useEffect, useState } from 'react'
import type { Episodio, Info } from '../types/api'
import { getEpisodios } from '../services/api'
import EpisodioCard from '../components/EpisodioCard'
import FiltroPills from '../components/FiltroPills'
import type { OpcaoFiltro } from '../components/FiltroPills'
import Paginacao from '../components/Paginacao'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'

const filtrosTemporada: OpcaoFiltro[] = [
  { valor: '', label: 'Todas' },
  { valor: 'S01', label: 'T1' },
  { valor: 'S02', label: 'T2' },
  { valor: 'S03', label: 'T3' },
  { valor: 'S04', label: 'T4' },
  { valor: 'S05', label: 'T5' },
]

export default function Episodios() {
  const [episodios, setEpisodios] = useState<Episodio[]>([])
  const [info, setInfo] = useState<Info | null>(null)
  const [pagina, setPagina] = useState(1)
  const [temporada, setTemporada] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [recarga, setRecarga] = useState(0)

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro('')

    getEpisodios({ page: pagina, season: temporada })
      .then((resposta) => {
        if (!ativo) return
        setEpisodios(resposta.results)
        setInfo(resposta.info)
      })
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))

    return () => {
      ativo = false
    }
  }, [pagina, temporada, recarga])

  function selecionarTemporada(valor: string) {
    setPagina(1)
    setTemporada(valor)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Episódios</h1>
        <p className="mt-1 text-neutral-400">Todos os episódios do universo Rick and Morty</p>
      </div>

      <FiltroPills
        opcoes={filtrosTemporada}
        valor={temporada}
        aoSelecionar={selecionarTemporada}
      />

      {carregando ? (
        <Loading />
      ) : erro ? (
        <MensagemErro mensagem={erro} aoTentarNovamente={() => setRecarga((r) => r + 1)} />
      ) : episodios.length === 0 ? (
        <p className="py-24 text-center text-neutral-400">Nenhum episódio encontrado.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {episodios.map((episodio) => (
              <EpisodioCard key={episodio.id} episodio={episodio} />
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
