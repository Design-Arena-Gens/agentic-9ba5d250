import Link from "next/link";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="absolute inset-0">
        <div className="absolute -left-10 top-20 h-72 w-72 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="absolute -right-10 bottom-10 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-24 text-center sm:px-10 md:py-32">
        <span className="inline-flex items-center rounded-full bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary-200">
          Blueprint de expansión Atomy
        </span>
        <div className="space-y-6 md:max-w-3xl">
          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Multiplica tu red Atomy con un modelo híbrido que combina producto, comunidad y datos
          </h1>
          <p className="text-lg leading-relaxed text-slate-200">
            Implementa una estructura de comercialización omnicanal y campañas de reclutamiento diseñadas para atraer, formar y retener líderes de alto impacto. Sin improvisar y con métricas claras desde el día uno.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="#plan"
            className="rounded-full bg-primary-500 px-8 py-3 text-sm font-semibold text-white shadow-xl shadow-primary-500/30 transition duration-200 hover:bg-primary-400"
          >
            Ver plan estratégico
          </Link>
          <Link
            href="#recruitment"
            className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white transition duration-200 hover:border-primary-400 hover:text-primary-200"
          >
            Diseñar campaña de reclutamiento
          </Link>
        </div>
        <div className="grid w-full gap-6 sm:grid-cols-3">
          {["Onboarding automatizado", "Liderazgo colaborativo", "Escalamiento sostenible"].map((item) => (
            <div key={item} className="card-glass rounded-2xl px-6 py-5 text-left">
              <p className="text-sm font-medium text-primary-200">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
