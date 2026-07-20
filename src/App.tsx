import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { FavoritosProvider } from './context/FavoritosContext'
import Navbar from './components/Navbar'
import Personagens from './pages/Personagens'
import Episodios from './pages/Episodios'
import Localizacoes from './pages/Localizacoes'
import Favoritos from './pages/Favoritos'

export default function App() {
  return (
    <FavoritosProvider>
      <BrowserRouter>
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-8">
          <Routes>
            <Route path="/" element={<Personagens />} />
            <Route path="/episodios" element={<Episodios />} />
            <Route path="/localizacoes" element={<Localizacoes />} />
            <Route path="/favoritos" element={<Favoritos />} />
          </Routes>
        </main>
      </BrowserRouter>
    </FavoritosProvider>
  )
}
