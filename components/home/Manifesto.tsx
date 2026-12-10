import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";

const beliefs = [
  "Una idea clara vale más que veinte publicaciones sueltas.",
  "Si no se puede medir, no se puede decidir.",
  "La marca se construye en la repetición, no en el golpe de suerte.",
];

export function Manifesto() {
  return (
    <section className="relative border-y border-[var(--hairline)] bg-[rgba(12,15,15,0.45)] py-16 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-7">
          <span className="eyebrow">El diagnóstico</span>
          <h2 className="display mt-5 text-[clamp(2.4rem,5.6vw,4.8rem)] text-white">
            No necesitas más posts.
            <br />
            <span className="text-[var(--lime)]">Necesitas un sistema.</span>
          </h2>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-5">
          <p className="lead">
            Publicar sin dirección genera movimiento, no crecimiento. Nosotros ordenamos la
            estrategia antes de sumar contenido, para que cada pieza tenga una función dentro
            de un recorrido.
          </p>

          <ul className="mt-7 flex flex-col gap-4">
            {beliefs.map((belief) => (
              <li key={belief} className="flex items-start gap-3">
                <CheckCircle
                  size={20}
                  weight="bold"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--lime)]"
                />
                <span className="text-sm leading-relaxed text-[var(--muted-strong)]">
                  {belief}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
