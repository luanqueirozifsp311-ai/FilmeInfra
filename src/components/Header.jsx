const links = [
  { rota: 'inicio', texto: 'Início' },
  { rota: 'filmes', texto: 'Filmes' },
  { rota: 'sobre', texto: 'Sobre' },
]

export default function Header({ rota }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-sala/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <a href="#inicio" className="font-titulo text-2xl font-extrabold text-gema">
          Cinemateca
        </a>
        <ul className="flex gap-1">
          {links.map((l) => (
            <li key={l.rota}>
              <a
                href={`#${l.rota}`}
                aria-current={rota === l.rota ? 'page' : undefined}
                className={`rounded px-4 py-2 font-medium transition ${
                  rota === l.rota ? 'bg-gema text-sala' : 'hover:bg-white/10'
                }`}
              >
                {l.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
