import { ArrowDown, MapPin } from 'lucide-react';

export function Hero() {
  return (
    <section id="inicio" className="mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-20">
      <div className="animate-floatIn">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-community-green/20 bg-white px-4 py-2 text-sm font-medium text-community-green shadow-sm">
          <MapPin size={16} />
          Aparecida de Goiania
        </div>

        <h1 className="max-w-3xl text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-6xl">
          Cursos gratuitos, vagas e oportunidades para a comunidade
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
          Um espaco simples para aproximar moradores de oportunidades de inclusao digital,
          qualificacao profissional e servicos locais que ajudam a abrir novas portas.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#cursos"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-community-green px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-emerald-700"
          >
            Ver cursos gratuitos
            <ArrowDown size={18} />
          </a>
          <a
            href="#vagas"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-ink transition hover:border-community-amber hover:text-community-green"
          >
            Conferir vagas
          </a>
        </div>
      </div>

      <div className="animate-floatIn rounded-[2rem] bg-ink p-5 text-white shadow-soft [animation-delay:120ms]">
        <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-community-amber">
            Conecta Aparecida
          </p>
          <div className="mt-10 grid gap-3">
            {['Cursos gratuitos do SENAI Goias', 'Vagas locais selecionadas', 'Servicos de apoio comunitario'].map(
              (item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-sm font-semibold">
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
