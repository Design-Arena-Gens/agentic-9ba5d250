import { ArrowTrendingUpIcon, BoltIcon, BuildingOfficeIcon, MegaphoneIcon, ShieldCheckIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { Hero } from "../components/Hero";
import { Section } from "../components/Section";
import { Card } from "../components/Card";
import { Timeline } from "../components/Timeline";
import { FAQ } from "../components/FAQ";
import { faq, growthLevers, pillars, revenueStreams, teamProfiles, timeline } from "../data/pillars";

const iconMap = {
  estrategia: <ArrowTrendingUpIcon className="h-6 w-6" />,
  operaciones: <BuildingOfficeIcon className="h-6 w-6" />,
  producto: <SparklesIcon className="h-6 w-6" />,
  reclutamiento: <MegaphoneIcon className="h-6 w-6" />,
  tecnologia: <BoltIcon className="h-6 w-6" />,
  compliance: <ShieldCheckIcon className="h-6 w-6" />,
};

const operationalBlocks = [
  {
    key: "estrategia",
    title: "Segmentación inteligente",
    description:
      "Identifica segmentos premium (wellness seekers, emprendedores y familias eco) y diseña catálogos con bundles personalizados por temporada y ticket promedio.",
  },
  {
    key: "producto",
    title: "Portafolio curado",
    description:
      "Selecciona 20 SKUs estrella, kits de inicio escalables y lanzamientos trimestrales con storytelling sensorial que resalte ingredientes funcionales.",
  },
  {
    key: "reclutamiento",
    title: "Campañas multicanal",
    description:
      "Funnel inbound basado en contenido educativo, anuncios de performance y live shopping. Seguimiento con scoring automático y nurture workflows.",
  },
  {
    key: "tecnologia",
    title: "Stack digital",
    description:
      "CRM + marketing automation, app móvil para distribuidores, dashboards de conversión y herramientas de social selling listas para usar.",
  },
  {
    key: "operaciones",
    title: "Cadena de suministro",
    description:
      "Forecasting colaborativo, centros de pick-up urbano y acuerdos con operadores logísticos para entregas en 48h con tracking en vivo.",
  },
  {
    key: "compliance",
    title: "Gobernanza y ética",
    description:
      "Contratos claros, auditorías trimestrales, manual de comunicación y programas de cumplimiento normativo en cada país objetivo.",
  },
];

const recruitmentStages = [
  {
    stage: "Atracción",
    goal: "Generar comunidad y posicionar la oportunidad",
    tactics: [
      "Masterclasses gratuitas con testimonios de líderes",
      "Campañas de referidos con recompensas escalonadas",
      "Ads segmentados con contenido de impacto social",
    ],
    kpis: ["CPL", "Registros al webinar", "Alcance orgánico"],
  },
  {
    stage: "Conversión",
    goal: "Transformar interesados en distribuidores activos",
    tactics: [
      "Workflows de nutrimiento hiper-personalizados",
      "Entrevistas grupales con simulación de ventas",
      "Gamificación de onboarding con logros y badges",
    ],
    kpis: ["Tasa de activación 30 días", "Valor inicial de pedido", "NPS onboarding"],
  },
  {
    stage: "Fidelización",
    goal: "Escalar líderes y evitar la rotación",
    tactics: [
      "Mentoría 90 días basada en data",
      "Labs mensuales de innovación de producto",
      "Retos comunitarios con beneficios exclusivos",
    ],
    kpis: ["Retention 90 días", "Ventas promedio por líder", "Participación en eventos"],
  },
];

const ctaItems = [
  {
    title: "Blueprint táctico",
    description: "Checklist inmediata para activar tu primer cohorte de líderes.",
  },
  {
    title: "Métricas accionables",
    description: "Cuadros de mando conectados para monitorear cada etapa del funnel.",
  },
  {
    title: "Soporte continuo",
    description: "Líder experto asignado para ejecutar junto a tu equipo.",
  },
];

export default function Page() {
  return (
    <main className="bg-slate-950 text-slate-50">
      <Hero />

      <Section
        id="modelo"
        kicker="Arquitectura del negocio"
        title="Modelo híbrido de distribución Atomy 2.0"
        description="Integración entre venta consultiva, contenido digital y experiencias presenciales para aumentar el valor de vida del cliente y profesionalizar tu red."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <Card key={pillar.title} title={pillar.title} description={pillar.description} />
          ))}
        </div>
      </Section>

      <Section
        id="plan"
        kicker="Estructura operativa"
        title="Sistema listo para escalar sin fricción"
        description="Cobertura integral desde el diseño de portafolio hasta la gobernanza, asegurando que cada fase tenga responsables, procesos y tecnología de soporte."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {operationalBlocks.map((block) => (
            <Card
              key={block.title}
              title={block.title}
              description={block.description}
              icon={iconMap[block.key as keyof typeof iconMap]}
            />
          ))}
        </div>
      </Section>

      <Section
        id="growth"
        kicker="Levers de crecimiento"
        title="Prioridades para acelerar resultados"
        description="Enfoque en palancas de alto impacto con iniciativas accionables y responsables claros para los primeros 18 meses."
      >
        <div className="table-grid">
          {growthLevers.map((lever) => (
            <div key={lever.label} className="card-glass gradient-ring rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{lever.label}</h3>
                <span className="rounded-full bg-secondary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-secondary">
                  Impacto {lever.impact}
                </span>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {lever.acciones.map((accion) => (
                  <li key={accion} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-secondary" />
                    <span>{accion}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="recruitment"
        kicker="Embudo de reclutamiento"
        title="Campañas diseñadas para atraer, activar y fidelizar talento"
        description="Metodología replicable para conectar con perfiles alineados, acelerar su curva de aprendizaje y mantenerlos motivados con incentivos relevantes."
      >
        <div className="space-y-6">
          {recruitmentStages.map((stage) => (
            <div key={stage.stage} className="card-glass gradient-ring rounded-2xl p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="md:max-w-sm">
                  <h3 className="text-xl font-semibold text-white">{stage.stage}</h3>
                  <p className="mt-2 text-sm text-slate-300">{stage.goal}</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary-200">Tácticas clave</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      {stage.tactics.map((tactic) => (
                        <li key={tactic} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-400" />
                          <span>{tactic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary-200">Métricas foco</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {stage.kpis.map((kpi) => (
                        <span key={kpi} className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                          {kpi}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="equipo"
        kicker="Roles críticos"
        title="Equipo núcleo para orquestar la expansión"
        description="Perfiles estratégicos que combinan habilidades comerciales, digitales y de experiencia de marca para facilitar el crecimiento sostenible."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {teamProfiles.map((profile) => (
            <Card key={profile.role} title={profile.role} description={profile.focus} />
          ))}
        </div>
      </Section>

      <Section
        id="finanzas"
        kicker="Monetización"
        title="Flujos de ingresos y drivers financieros"
        description="Diversificación de ingresos que fortalece la rentabilidad mientras incentiva el compromiso y la recompra." 
      >
        <div className="space-y-4">
          {revenueStreams.map((stream) => (
            <div key={stream.name} className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 sm:flex-row sm:items-center">
              <h3 className="text-lg font-semibold text-white">{stream.name}</h3>
              <p className="text-sm text-slate-300 sm:max-w-md">{stream.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="roadmap"
        kicker="Ruta de implementación"
        title="Hoja de ruta 24 meses"
        description="Secuencia de despliegue con acciones concretas, responsable sugerido y entregables esperados para cada fase."
      >
        <div className="card-glass gradient-ring rounded-3xl p-10">
          <Timeline phases={timeline} />
        </div>
      </Section>

      <Section
        id="faq"
        kicker="Dudas clave"
        title="Preguntas frecuentes"
      >
        <FAQ items={faq} />
      </Section>

      <section className="relative overflow-hidden bg-gradient-to-r from-primary-600 via-primary-500 to-secondary">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-1/4 top-0 h-40 w-40 rounded-full bg-white blur-3xl" />
          <div className="absolute right-1/4 bottom-10 h-56 w-56 rounded-full bg-white blur-3xl" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-20 text-center sm:px-10">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Lista para activar tu nueva red Atomy
          </h2>
          <p className="max-w-3xl text-base text-white/80">
            Obtén el plan táctico completo, plantillas de campañas y dashboards operativos para lanzar en 30 días. Alineado con la cultura colaborativa de Atomy y sin perder el foco en la rentabilidad.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {ctaItems.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/30 bg-white/10 p-6 text-left">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-white/80">{item.description}</p>
              </div>
            ))}
          </div>
          <a
            href="mailto:alianzas@atomyblueprint.com"
            className="rounded-full bg-white px-10 py-3 text-sm font-semibold text-primary-700 shadow-lg transition duration-200 hover:bg-slate-100"
          >
            Solicitar acompañamiento experto
          </a>
        </div>
      </section>
    </main>
  );
}
