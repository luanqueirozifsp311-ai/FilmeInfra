// Pôster gerado por CSS: gradiente + título em tipografia grande.
export default function Poster({ filme, className = '' }) {
  const [a, b] = filme.cores
  return (
    <div
      className={`relative flex aspect-[2/3] flex-col justify-end overflow-hidden rounded-md p-4 ${className}`}
      style={{ background: `linear-gradient(160deg, ${a} 0%, ${b} 85%)` }}
      role="img"
      aria-label={`Pôster do filme ${filme.titulo}`}
    >
      <span className="absolute right-3 top-3 font-titulo text-5xl font-extrabold leading-none text-white/25">
        {String(filme.ano).slice(2)}
      </span>
      <h3 className="font-titulo text-2xl font-extrabold leading-tight text-white">{filme.titulo}</h3>
      <p className="mt-1 text-xs text-white/75">{filme.diretor}</p>
    </div>
  )
}
