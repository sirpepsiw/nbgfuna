import Link from "next/link";
import {
  ArrowUpRight,
  ChartLineUp,
  Megaphone,
  Palette,
  PencilSimple,
} from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site";

function ServiceIcon({ name }: { name: (typeof services)[number]["icon"] }) {
  const props = { size: 24, weight: "bold" as const, "aria-hidden": true };
  switch (name) {
    case "pencil":
      return <PencilSimple {...props} />;
    case "megaphone":
      return <Megaphone {...props} />;
    case "palette":
      return <Palette {...props} />;
    case "chart":
      return <ChartLineUp {...props} />;
  }
}

export function Services() {
  const [content, paid, branding, analytics] = services;

  return (
    <section id="servicios" className="section-y">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Servicios"
            title={
              <>
                Cuatro frentes.
                <br />
                <span className="text-[var(--lime)]">Un mismo sistema.</span>
              </>
            }
            description="No vendemos piezas sueltas. Integramos contenido, inversión y marca para que cada acción tenga una lectura y un siguiente paso."
            actions={
              <Link href="/#metodo" className="link-arrow">
                Ver el método
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <article
              id={content.id}
              className="card card-hover flex h-full flex-col p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-[6px] border border-[var(--line)] bg-[rgba(215,255,0,0.06)] text-[var(--lime)]">
                  <ServiceIcon name={content.icon} />
                </span>
                <span className="font-display text-5xl leading-none text-[rgba(215,255,0,0.16)]">
                  {content.index}
                </span>
              </div>

              <h3 className="display mt-8 text-[clamp(1.8rem,3.5vw,2.8rem)] text-white">
                {content.title}
              </h3>
              <p className="body-copy mt-4 max-w-lg">{content.description}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {content.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="card-inset mt-auto grid h-28 grid-cols-7 items-end gap-2 p-4">
                {[26, 40, 34, 52, 46, 68, 84].map((height, index) => (
                  <span
                    key={height}
                    style={{ height: `${height}%`, animationDelay: `${index * 80}ms` }}
                    className="bar-grow block min-h-3 rounded-[2px] bg-[linear-gradient(180deg,rgba(215,255,0,0.85),rgba(215,255,0,0.25))]"
                  />
                ))}
              </div>

              <Link href="/#contacto" className="link-arrow mt-6">
                Hablemos de contenido
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            </article>
          </Reveal>

          {[paid, branding].map((service, index) => (
            <Reveal key={service.id} delay={80 + index * 70} className="lg:col-span-5">
              <article
                id={service.id}
                className="card card-hover flex h-full flex-col p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-[6px] border border-[var(--line)] bg-[rgba(215,255,0,0.06)] text-[var(--lime)]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="font-display text-4xl leading-none text-[rgba(215,255,0,0.16)]">
                    {service.index}
                  </span>
                </div>

                <h3 className="h3 mt-6 text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {service.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>

                <Link href="/#contacto" className="link-arrow mt-6">
                  Explorar servicio
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}

          <Reveal delay={180} className="lg:col-span-12">
            <article
              id={analytics.id}
              className="card card-hover flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7"
            >
              <div className="flex items-start gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-[6px] border border-[var(--line)] bg-[rgba(215,255,0,0.06)] text-[var(--lime)]">
                  <ServiceIcon name={analytics.icon} />
                </span>
                <div>
                  <h3 className="h3 text-white">{analytics.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                    {analytics.description}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-6">
                <span className="font-display text-5xl leading-none text-[rgba(215,255,0,0.16)]">
                  {analytics.index}
                </span>
                <Link href="/#contacto" className="btn btn-ghost btn-sm">
                  Medir mi cuenta
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
