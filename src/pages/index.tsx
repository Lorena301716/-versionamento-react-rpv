import Link from "next/link";

const exercises = [
  {
    id: 1,
    title: "Theme Toggle",
    description: "Estado + Estilização (dark/light mode)"
  },
  {
    id: 2,
    title: "Counter com Histórico",
    description: "Estado (useState + lista)"
  },
  {
    id: 3,
    title: "Formulário de Login",
    description: "Formulários + Validação básica"
  },
  {
    id: 4,
    title: "Formulário de Cadastro",
    description: "Formulários + Validação avançada"
  },
  {
    id: 5,
    title: "Lista de Usuários",
    description: "Consumo de API (JSONPlaceholder)"
  },
  {
    id: 6,
    title: "Buscador com Filtro",
    description: "Estado + API + Estilização"
  },
  {
    id: 7,
    title: "Todo List",
    description: "Estado completo (CRUD) + Estilização"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100 px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <section className="mb-12 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_18px_60px_-30px_rgba(15,23,42,0.8)] backdrop-blur-xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/90">Painel de Exercícios</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Escolha um exercício e comece a programar.
              </h1>
              <p className="mt-4 max-w-2xl text-slate-300 sm:text-lg">
                Cada card abre a página do exercício correspondente. Aqui você pode revisar, testar e evoluir cada item com um design mais limpo e claro.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-950/80 p-6 text-slate-100 shadow-lg shadow-cyan-500/10 sm:w-[320px]">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Dica</p>
              <p className="mt-3 text-base leading-7 text-slate-300">
                Seus exercícios ficam organizados em uma grade visual. Clique no botão para abrir a página e executar o desenvolvimento.
              </p>
            </div>
          </div>
        </section>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {exercises.map((exercicio) => (
            <Link
              key={exercicio.id}
              href={`/exercicio-${exercicio.id}`}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 p-6 shadow-[0_15px_35px_-20px_rgba(15,23,42,0.8)] transition hover:-translate-y-1 hover:shadow-[0_25px_70px_-35px_rgba(14,165,233,0.4)]"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex rounded-full bg-cyan-400 bg-opacity-15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
                  Exercício {exercicio.id}
                </span>
                <span className="text-sm font-medium text-slate-400 transition group-hover:text-cyan-200">
                  Ver página →
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-semibold text-white">{exercicio.title}</h2>
              <p className="mt-3 text-slate-300">{exercicio.description}</p>

              <div className="mt-8 flex items-center justify-between text-slate-400">
                <span className="text-sm">Clique para abrir</span>
                <span className="rounded-full border border-cyan-400/20 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-200">
                  Abrir</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
