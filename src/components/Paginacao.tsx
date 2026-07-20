export default function Paginacao({
  paginaAtual,
  totalPaginas,
  aoAnterior,
  aoProxima,
}: {
  paginaAtual: number
  totalPaginas: number
  aoAnterior: () => void
  aoProxima: () => void
}) {
  if (totalPaginas <= 1) return null

  return (
    <div className="flex items-center justify-center gap-4 py-10">
      <button
        onClick={aoAnterior}
        disabled={paginaAtual <= 1}
        className="inline-flex items-center gap-1 rounded-lg border border-neutral-800 px-4 py-2 text-sm font-medium text-neutral-200 transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        ‹ Anterior
      </button>

      <span className="text-sm text-neutral-400">
        Página <span className="font-semibold text-neutral-100">{paginaAtual}</span> de{' '}
        <span className="font-semibold text-neutral-100">{totalPaginas}</span>
      </span>

      <button
        onClick={aoProxima}
        disabled={paginaAtual >= totalPaginas}
        className="inline-flex items-center gap-1 rounded-lg border border-neutral-800 px-4 py-2 text-sm font-medium text-neutral-200 transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Próxima ›
      </button>
    </div>
  )
}
