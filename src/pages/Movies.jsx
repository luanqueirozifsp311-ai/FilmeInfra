import { useState } from 'react'
import { movies, generos } from '../data/movies.js'
import MovieCard from '../components/MovieCard.jsx'

export default function Movies({ onOpen }) {
  const [genero, setGenero] = useState('Todos')
  const [busca, setBusca] = useState('')

  const lista = movies.filter(
    (m) =>
      (genero === 'Todos' || m.genero === genero) &&
      m.titulo.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-titulo text-4xl font-extrabold">Catálogo de filmes</h1>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por gênero">
          {generos.map((g) => (
            <button
              key={g}
              onClick={() => setGenero(g)}
              aria-pressed={genero === g}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                genero === g ? 'bg-gema text-sala' : 'bg-painel hover:bg-painel/70'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar pelo título"
          aria-label="Buscar filme pelo título"
          className="w-full rounded bg-painel px-4 py-2 placeholder:text-papel/50 md:w-72"
        />
      </div>

      {lista.length === 0 ? (
        <p className="mt-12 text-papel/70">Nenhum filme encontrado. Tente outro título ou escolha “Todos” os gêneros.</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {lista.map((f) => (
            <MovieCard key={f.id} filme={f} onOpen={onOpen} />
          ))}
        </div>
      )}
    </section>
  )
}
