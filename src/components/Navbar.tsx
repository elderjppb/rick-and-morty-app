import { NavLink } from 'react-router-dom'
import { useFavoritos } from '../context/FavoritosContext'

const links = [
  { para: '/', label: 'Personagens' },
  { para: '/episodios', label: 'Episódios' },
  { para: '/localizacoes', label: 'Localizações' },
]

export default function Navbar() {
  const { total } = useFavoritos()

  return (
    <header className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/15 text-emerald-400">
            ⚡
          </span>
          <span className="text-lg font-bold">
            Rick <span className="text-emerald-400">&</span> Morty
          </span>
        </NavLink>

        <div className="flex flex-wrap items-center gap-1">
          {links.map((link) => (
            <NavLink
              key={link.para}
              to={link.para}
              end={link.para === '/'}
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'text-neutral-400 hover:text-neutral-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to="/favoritos"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-red-500/10 text-red-400'
                  : 'text-neutral-400 hover:text-neutral-100'
              }`
            }
          >
            ♥ Favoritos
            {total > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                {total}
              </span>
            )}
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
