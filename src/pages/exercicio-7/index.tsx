import Link from "next/link";

export default function Exercicio7() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100 px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_18px_60px_-30px_rgba(15,23,42,0.8)] backdrop-blur-xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/90">Exercício 7</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Todo List</h1>
              <p className="mt-4 max-w-3xl text-slate-300 sm:text-lg">Estado completo (CRUD) + Estilização</p>
            </div>
            <Link href="/" className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
              Voltar à lista
            </Link>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/95 p-8 shadow-[0_15px_45px_-25px_rgba(0,0,0,0.7)]">
            <h2 className="text-2xl font-semibold text-white">Como montar a Todo List</h2>
            <p className="mt-4 text-slate-300">Crie tarefas com nome e status, e permita adicionar, editar, completar e remover itens do CRUD.</p>
            <div className="mt-8 space-y-4 text-slate-300">
              <div>
                <p className="font-semibold text-white">O que incluir</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-400">
                  <li>Adicionar e remover tarefas.</li>
                  <li>Marcar itens como concluídos.</li>
                  <li>Editar título e manter a lista organizada.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-cyan-400/10 bg-slate-900/95 p-8 shadow-[0_15px_45px_-25px_rgba(14,165,233,0.15)]">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Foco</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">CRUD completo</h3>
            <p className="mt-4 text-slate-300">Mantenha os dados em estado local e ofereça uma experiência fluida com ações claras de criação, edição e exclusão.</p>
            <div className="mt-8 space-y-4 text-slate-300">
              <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4">
                <p className="font-semibold text-white">Dica</p>
                <p className="mt-2 text-sm text-slate-400">Use animações sutis no hover e destaque os itens concluídos com um estilo diferenciado.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
