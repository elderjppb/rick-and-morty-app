export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-neutral-700 border-t-emerald-400" />
      <p className="text-sm text-neutral-400">Carregando...</p>
    </div>
  )
}
