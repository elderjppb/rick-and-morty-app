export default function MensagemErro({
  mensagem,
  aoTentarNovamente,
}: {
  mensagem: string
  aoTentarNovamente?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <p className="text-red-400">{mensagem}</p>
      {aoTentarNovamente && (
        <button
          onClick={aoTentarNovamente}
          className="rounded-lg bg-neutral-800 px-4 py-2 text-sm font-medium text-neutral-100 transition hover:bg-neutral-700"
        >
          Tentar novamente
        </button>
      )}
    </div>
  )
}
