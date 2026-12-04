import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import MovieModal from './components/MovieModal.jsx'
import Home from './pages/Home.jsx'
import Movies from './pages/Movies.jsx'
import About from './pages/About.jsx'

const lerRota = () => {
  const r = window.location.hash.replace('#', '')
  return ['inicio', 'filmes', 'sobre'].includes(r) ? r : 'inicio'
}

export default function App() {
  const [rota, setRota] = useState(lerRota())
  const [aberto, setAberto] = useState(null)

  useEffect(() => {
    const aoMudar = () => { setRota(lerRota()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <Header rota={rota} />
      <main className="flex-1">
        {rota === 'inicio' && <Home onOpen={setAberto} />}
        {rota === 'filmes' && <Movies onOpen={setAberto} />}
        {rota === 'sobre' && <About />}
      </main>
      <footer className="border-t border-white/10 py-6 text-center text-sm text-papel/60">
        Cinemateca • Infraestrutura 2 • Informática para Web • 11/2026
      </footer>
      <MovieModal filme={aberto} onClose={() => setAberto(null)} />
    </div>
  )
}
