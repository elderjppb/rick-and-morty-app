import type { Localizacao } from '../types/api'

const TIPOS: Record<string, { classe: string; icone: string }> = {
  Planet: { classe: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400', icone: '🌍' },
  'Space station': { classe: 'border-blue-500/30 bg-blue-500/10 text-blue-400', icone: '🛰️' },
  Microverse: { classe: 'border-amber-500/30 bg-amber-500/10 text-amber-400', icone: '🔬' },
  TV: { classe: 'border-purple-500/30 bg-purple-500/10 text-purple-400', icone: '📺' },
  Resort: { classe: 'border-orange-500/30 bg-orange-500/10 text-orange-400', icone: '🏖️' },
  Cluster: { classe: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400', icone: '✨' },
  Dream: { classe: 'border-pink-500/30 bg-pink-500/10 text-pink-400', icone: '💭' },
}

const PADRAO = {
  classe: 'border-neutral-600/40 bg-neutral-500/10 text-neutral-300',
  icone: '📍',
}

export default function LocalizacaoCard({ localizacao }: { localizacao: Localizacao }) {
  const tipo = TIPOS[localizacao.type] ?? PADRAO

  return (
    <article className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 transition hover:border-neutral-700">
      <div className="flex items-start justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${tipo.classe}`}
        >
          {tipo.icone} {localizacao.type || 'Desconhecido'}
        </span>
        <span className="text-xs text-neutral-400">
          👥 {localizacao.residents.length} residentes
        </span>
      </div>

      <h3 className="mt-3 font-semibold text-neutral-100">{localizacao.name}</h3>
      <p className="mt-1 text-sm text-neutral-400">{localizacao.dimension}</p>
    </article>
  )
}
