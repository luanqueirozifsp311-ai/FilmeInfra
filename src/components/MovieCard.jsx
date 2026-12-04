import Poster from './Poster.jsx'

export default function MovieCard({ filme, onOpen }) {
  return (
    <button
      onClick={() => onOpen(filme)}
      className="group text-left"
      aria-label={`Ver detalhes de ${filme.titulo}`}
    >
      <Poster filme={filme} className="transition group-hover:-translate-y-1" />
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="text-papel/70">{filme.ano} • {filme.genero}</span>
        <span className="font-bold text-gema">★ {filme.nota.toFixed(1)}</span>
      </div>
    </button>
  )
}
