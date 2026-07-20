export interface OpcaoFiltro {
  valor: string
  label: string
}

export default function FiltroPills({
  opcoes,
  valor,
  aoSelecionar,
}: {
  opcoes: OpcaoFiltro[]
  valor: string
  aoSelecionar: (valor: string) => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {opcoes.map((opcao) => {
        const ativo = opcao.valor === valor
        return (
          <button
            key={opcao.valor}
            onClick={() => aoSelecionar(opcao.valor)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              ativo
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                : 'border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
            }`}
          >
            {opcao.label}
          </button>
        )
      })}
    </div>
  )
}
