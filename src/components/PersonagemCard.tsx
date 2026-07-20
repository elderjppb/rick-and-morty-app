import type { Personagem } from '../types/api'
import { useFavoritos } from '../context/FavoritosContext'
import StatusBadge from './StatusBadge'

export default function PersonagemCard({
  personagem,
  mostrarBotaoRemover = false,
}: {
  personagem: Personagem
  mostrarBotaoRemover?: boolean
}) {
  const { alternarFavorito, removerFavorito, ehFavorito } = useFavoritos()
  const favoritado = ehFavorito(personagem.id)

  return (
    <article className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 transition hover:border-neutral-700">
      <div className="relative">
        <img
          src={personagem.image}
          alt={personagem.name}
          loading="lazy"
          className="aspect-square w-full object-cover"
        />
        <button
          onClick={() => alternarFavorito(personagem)}
          aria-label={favoritado ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          className={`absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full text-lg transition ${
            favoritado
              ? 'bg-red-500 text-white'
              : 'bg-black/50 text-neutral-200 hover:bg-black/70'
          }`}
        >
          {favoritado ? '♥' : '♡'}
        </button>
      </div>

      <div className="space-y-2 p-4">
        <h3 className="font-semibold text-neutral-100">{personagem.name}</h3>
        <p className="text-sm text-neutral-400">{personagem.species}</p>
        <StatusBadge status={personagem.status} />

        {mostrarBotaoRemover && (
          <button
            onClick={() => removerFavorito(personagem.id)}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/20"
          >
            ♥ Remover dos favoritos
          </button>
        )}
      </div>
    </article>
  )
}
