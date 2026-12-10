import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    when: "Semana 1",
    description:
      "Auditamos cuenta, oferta, contenido y datos. Identificamos qué frena el crecimiento y qué conviene dejar de hacer.",
  },
  {
    number: "02",
    title: "Sistema",
    when: "Semanas 2–3",
    description:
      "Definimos idea madre, pilares, formatos y calendario. Traducimos la estrategia a un plan que el equipo puede ejecutar.",
  },
  {
    number: "03",
    title: "Ejecución",
    when: "Semana 4 en adelante",
    description:
      "Producimos contenido, activamos campañas y ajustamos la identidad en cada punto de contacto con la audiencia.",
  },
  {
    number: "04",
    title: "Lectura",
    when: "Cada semana",
    description:
      "Revisamos señales, documentamos aprendizajes y decidimos el siguiente movimiento. El sistema mejora con evidencia.",
  },
];

export function Process() {
  return (
    <section id="metodo" className="section-y">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Método"
            title={
              <>
                De la intuición
                <br />
                <span className="text-[var(--lime)]">al sistema.</span>
              </>
            }
            description="Un proceso corto para ordenar, ejecutar y aprender. Sin presentaciones eternas: decisiones claras y trabajo semanal."
          />
        </Reveal>

        <ol className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.number} delay={index * 70} className="relative">
              <div className="h-px w-full bg-[var(--line)]" />
              <div className="flex items-start justify-between gap-4 pt-6">
                <span className="step-number" aria-hidden="true">
                  {step.number}
                </span>
                <span className="mono-label pt-1 text-[var(--lime)]">{step.when}</span>
              </div>
              <h3 className="display mt-6 text-2xl text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
