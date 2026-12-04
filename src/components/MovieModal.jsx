import { useEffect } from 'react'
import Poster from './Poster.jsx'

export default function MovieModal({ filme, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!filme) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={filme.titulo}
    >
      <div
        className="grid max-h-[90vh] w-full max-w-3xl gap-6 overflow-y-auto rounded-lg bg-fundo p-6 sm:grid-cols-[220px_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <Poster filme={filme} />
        <div>
          <h2 className="font-titulo text-3xl font-extrabold">{filme.titulo}</h2>
          <p className="mt-1 text-papel/70">{filme.ano} • {filme.duracao} • {filme.genero}</p>
          <p className="mt-4 text-lg font-bold text-gema">★ {filme.nota.toFixed(1)} / 10</p>
          <p className="mt-4 max-w-prose leading-relaxed">{filme.sinopse}</p>
          <p className="mt-4 text-sm text-papel/70">Direção: {filme.diretor}</p>
          <button
            onClick={onClose}
            className="mt-6 rounded bg-gema px-5 py-2 font-bold text-sala hover:bg-coral"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}
