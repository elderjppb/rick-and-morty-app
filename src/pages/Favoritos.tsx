import { Link } from 'react-router-dom'
import { useFavoritos } from '../context/FavoritosContext'
import PersonagemCard from '../components/PersonagemCard'

export default function Favoritos() {
  const { favoritos, total } = useFavoritos()

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Favoritos</h1>
          <p className="mt-1 text-neutral-400">
            {total === 0
              ? 'Seus personagens favoritos aparecerão aqui'
              : `${total} ${total > 1 ? 'personagens favoritados' : 'personagem favoritado'}`}
          </p>
        </div>
        {total > 0 && (
          <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-sm font-medium text-red-400">
            {total} favorito{total > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {total === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-red-500/10 text-3xl text-red-400">
            ♥
          </span>
          <h2 className="text-lg font-semibold">Você ainda não tem favoritos</h2>
          <p className="text-neutral-400">
            Explore os personagens e clique no ícone de coração para favoritar.
          </p>
          <Link
            to="/"
            className="rounded-lg bg-emerald-500 px-5 py-2.5 font-semibold text-neutral-950 transition hover:bg-emerald-400"
          >
            Explorar personagens
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoritos.map((personagem) => (
            <PersonagemCard
              key={personagem.id}
              personagem={personagem}
              mostrarBotaoRemover
            />
          ))}
        </div>
      )}
    </div>
  )
}
