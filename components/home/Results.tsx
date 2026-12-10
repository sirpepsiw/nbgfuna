import { ArrowUpRight, Pulse, Target, ChartLineUp } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const signals = [
  {
    icon: Pulse,
    title: "Contenido que retiene",
    value: "45%+",
    label: "retención objetivo en video corto",
    description:
      "Medimos si la pieza se ve completa, se guarda y se comparte. El alcance sin retención es ruido caro.",
  },
  {
    icon: Target,
    title: "Paid con señal",
    value: "40–50",
    label: "eventos semanales por conjunto",
    description:
      "Estructuramos las campañas para que el algoritmo aprenda con datos suficientes, no con presupuesto regalado.",
  },
];

export function Results() {
  return (
    <section id="casos" className="section-y border-y border-[var(--hairline)] bg-[rgba(12,15,15,0.35)]">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Resultados"
            title={
              <>
                El crecimiento se lee
                <br />
                <span className="text-[var(--lime)]">en señales concretas.</span>
              </>
            }
            description="No prometemos viralidad. Construimos las condiciones para que el crecimiento sea medible, repetible y defendible frente a cualquier equipo."
            actions={
              <a href="mailto:hola@funanbg.digital?subject=Quiero%20ver%20un%20caso" className="link-arrow">
                Pedir un caso
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="card flex h-full flex-col overflow-hidden">
              <div className="cover-art relative h-52 sm:h-64" data-variant="1">
                <span className="cover-mark">
                  <span>
                    Caso tipo
                    <br />
                    Servicios B2B
                  </span>
                </span>
                <span className="absolute left-4 top-4 z-10 chip">Ejemplo compuesto</span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="mono-label">De publicar sin rumbo a un sistema de demanda</p>
                <h3 className="display mt-4 text-[clamp(1.7rem,3vw,2.5rem)] text-white">
                  Una marca de servicios que dejó de depender del algoritmo
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  Reordenamos el contenido por intención de compra, conectamos las campañas a
                  una oferta clara y armamos un tablero semanal. El equipo pasó de preguntar
                  «qué publicamos» a decidir «qué movemos esta semana».
                </p>

                <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-[var(--hairline)] pt-6">
                  {[
                    { value: "+38%", label: "Conversaciones calificadas" },
                    { value: "−24%", label: "Costo por resultado" },
                    { value: "3,1x", label: "Guardados por alcance" },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <dt className="mono-label text-[0.56rem] leading-snug">{metric.label}</dt>
                      <dd className="stat-value mt-2 text-[clamp(1.7rem,3vw,2.5rem)]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mono-label mt-5 text-[0.56rem] leading-relaxed">
                  Ejemplo compuesto con patrones de proyectos comparables. No representa una
                  cuenta individual.
                </p>
              </div>
            </article>
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {signals.map((signal, index) => {
              const Icon = signal.icon;
              return (
                <Reveal key={signal.title} delay={90 + index * 80} className="flex-1">
                  <article className="card card-hover flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid size-11 place-items-center rounded-[6px] border border-[var(--line)] bg-[rgba(215,255,0,0.06)] text-[var(--lime)]">
                        <Icon size={22} weight="bold" aria-hidden="true" />
                      </span>
                      <ArrowUpRight
                        size={18}
                        weight="bold"
                        aria-hidden="true"
                        className="text-[var(--muted)]"
                      />
                    </div>
                    <h3 className="h3 mt-6 text-white">{signal.title}</h3>
                    <p className="mt-4 flex items-baseline gap-3">
                      <span className="stat-value text-[clamp(2rem,3.4vw,2.8rem)]">
                        {signal.value}
                      </span>
                      <span className="mono-label max-w-[10rem] leading-snug">{signal.label}</span>
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                      {signal.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}

            <Reveal delay={250}>
              <div className="card-inset flex items-center gap-4 p-5">
                <ChartLineUp size={22} weight="bold" aria-hidden="true" className="shrink-0 text-[var(--lime)]" />
                <p className="text-sm leading-relaxed text-[var(--muted-strong)]">
                  Cada cuenta recibe un tablero con tres capas: distribución, intención y
                  negocio.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
