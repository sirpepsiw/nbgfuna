import { Reveal } from "@/components/ui/Reveal";

const principles = [
  {
    number: "01",
    title: "Datos antes que opinión",
    description:
      "Cada decisión tiene una hipótesis y una forma de comprobarla. Si no hay dato, diseñamos el experimento.",
  },
  {
    number: "02",
    title: "Sistema antes que suerte",
    description:
      "Preferimos un proceso repetible a un golpe viral. El crecimiento sostenido se construye, no se improvisa.",
  },
  {
    number: "03",
    title: "Ejecución antes que promesa",
    description:
      "Entregamos piezas, campañas y tableros funcionando. Las presentaciones son el medio, no el resultado.",
  },
];

export function Values() {
  return (
    <section className="pb-[var(--section-y)]">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Principios</span>
              <h2 className="h2 mt-4 text-white">
                Lo que <span className="text-[var(--lime)]">no</span> negociamos.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
              Tres reglas que ordenan cómo trabajamos y qué tipo de resultados podemos
              defender.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 border-t border-[var(--hairline)]">
          {principles.map((principle, index) => (
            <Reveal key={principle.number} delay={index * 70}>
              <div className="group grid gap-4 border-b border-[var(--hairline)] py-7 transition-colors duration-200 hover:bg-[rgba(215,255,0,0.025)] md:grid-cols-12 md:items-baseline">
                <span className="mono-label text-[var(--lime)] md:col-span-1">
                  {principle.number}
                </span>
                <h3 className="display text-[clamp(1.5rem,3vw,2.4rem)] text-white md:col-span-5">
                  {principle.title}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-[var(--muted)] md:col-span-6">
                  {principle.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
