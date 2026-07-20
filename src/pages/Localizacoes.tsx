import { useEffect, useState } from 'react'
import type { Info, Localizacao } from '../types/api'
import { getLocalizacoes } from '../services/api'
import LocalizacaoCard from '../components/LocalizacaoCard'
import FiltroPills from '../components/FiltroPills'
import type { OpcaoFiltro } from '../components/FiltroPills'
import Paginacao from '../components/Paginacao'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'

const filtrosTipo: OpcaoFiltro[] = [
  { valor: '', label: 'Todos' },
  { valor: 'Planet', label: 'Planeta' },
  { valor: 'Space station', label: 'Estação espacial' },
  { valor: 'Microverse', label: 'Microverso' },
  { valor: 'TV', label: 'TV' },
  { valor: 'Resort', label: 'Resort' },
]

export default function Localizacoes() {
  const [localizacoes, setLocalizacoes] = useState<Localizacao[]>([])
  const [info, setInfo] = useState<Info | null>(null)
  const [pagina, setPagina] = useState(1)
  const [tipo, setTipo] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [recarga, setRecarga] = useState(0)

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro('')

    getLocalizacoes({ page: pagina, type: tipo })
      .then((resposta) => {
        if (!ativo) return
        setLocalizacoes(resposta.results)
        setInfo(resposta.info)
      })
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))

    return () => {
      ativo = false
    }
  }, [pagina, tipo, recarga])

  function selecionarTipo(valor: string) {
    setPagina(1)
    setTipo(valor)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Localizações</h1>
        <p className="mt-1 text-neutral-400">Explore todos os lugares do universo Rick and Morty</p>
      </div>

      <FiltroPills opcoes={filtrosTipo} valor={tipo} aoSelecionar={selecionarTipo} />

      {carregando ? (
        <Loading />
      ) : erro ? (
        <MensagemErro mensagem={erro} aoTentarNovamente={() => setRecarga((r) => r + 1)} />
      ) : localizacoes.length === 0 ? (
        <p className="py-24 text-center text-neutral-400">Nenhuma localização encontrada.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {localizacoes.map((localizacao) => (
              <LocalizacaoCard key={localizacao.id} localizacao={localizacao} />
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
