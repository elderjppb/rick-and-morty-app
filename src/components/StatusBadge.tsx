import type { Personagem } from '../types/api'

const ESTILOS: Record<string, { label: string; classe: string; dot: string }> = {
  alive: {
    label: 'Vivo',
    classe: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    dot: 'bg-emerald-400',
  },
  dead: {
    label: 'Morto',
    classe: 'bg-red-500/10 text-red-400 border-red-500/30',
    dot: 'bg-red-400',
  },
  unknown: {
    label: 'Desconhecido',
    classe: 'bg-neutral-500/10 text-neutral-400 border-neutral-500/30',
    dot: 'bg-neutral-400',
  },
}

export default function StatusBadge({ status }: { status: Personagem['status'] }) {
  const estilo = ESTILOS[status.toLowerCase()] ?? ESTILOS.unknown

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${estilo.classe}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${estilo.dot}`} />
      {estilo.label}
    </span>
  )
}
