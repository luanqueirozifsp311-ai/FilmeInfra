import { movies } from '../data/movies.js'
import MovieCard from '../components/MovieCard.jsx'
import Poster from '../components/Poster.jsx'

export default function Home({ onOpen }) {
  const destaque = movies.find((m) => m.titulo === 'O Poderoso Chefão')
  const melhores = [...movies].sort((a, b) => b.nota - a.nota).slice(0, 5)

  return (
    <>
      <section className="bg-fundo">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-[1fr_280px]">
          <div>
            <h1 className="max-w-xl font-titulo text-5xl font-extrabold leading-[1.05] md:text-6xl">
              Encontre o próximo filme da sua noite.
            </h1>
            <p className="mt-4 max-w-md text-lg text-papel/80">
              Explore clássicos, animações e sucessos do cinema brasileiro. Filtre por gênero e leia a sinopse de cada título.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#filmes" className="rounded bg-gema px-6 py-3 font-bold text-sala hover:bg-coral">
                Ver catálogo
              </a>
              <button onClick={() => onOpen(destaque)} className="rounded border border-papel/40 px-6 py-3 font-bold hover:bg-white/10">
                Filme em destaque
              </button>
            </div>
          </div>
          <Poster filme={destaque} className="mx-auto w-56 rotate-2 shadow-2xl md:w-full" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 font-titulo text-3xl font-extrabold">Mais bem avaliados</h2>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {melhores.map((f) => (
            <MovieCard key={f.id} filme={f} onOpen={onOpen} />
          ))}
        </div>
      </section>
    </>
  )
}
