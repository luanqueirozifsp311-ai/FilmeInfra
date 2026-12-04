const info = [
  { rotulo: 'Integrante do grupo', valor: 'Gabriel Gimenes' },
  { rotulo: 'Disciplina', valor: 'INFRAESTRUTURA 2' },
  { rotulo: 'Curso', valor: 'INFORMÁTICA PARA WEB' },
  { rotulo: 'Mês/Ano', valor: '11/2026' },
]

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-titulo text-4xl font-extrabold">Sobre</h1>
      <p className="mt-3 text-papel/80">Projeto front-end de catálogo de filmes, feito com React e Tailwind CSS.</p>
      <dl className="mt-8 divide-y divide-white/10 rounded-lg bg-fundo">
        {info.map((i) => (
          <div key={i.rotulo} className="grid gap-1 px-6 py-4 sm:grid-cols-[200px_1fr]">
            <dt className="text-papel/60">{i.rotulo}</dt>
            <dd className="text-lg font-bold">{i.valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
