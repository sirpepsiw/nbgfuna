import Link from "next/link";
import { ArrowUp, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";
import { services, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-[var(--hairline)] bg-[rgba(12,15,15,0.55)]">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Estudio digital de contenido, paid media y branding. Diseñamos sistemas para
              crecer en redes sin depender de la suerte.
            </p>
            <div className="mt-8 flex flex-col gap-3 text-sm text-[var(--muted-strong)]">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-[var(--lime)]"
              >
                <EnvelopeSimple size={17} weight="bold" aria-hidden="true" className="text-[var(--lime)]" />
                {site.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={17} weight="bold" aria-hidden="true" className="text-[var(--lime)]" />
                {site.location}
              </span>
            </div>
          </div>

          <nav aria-label="Navegación del pie" className="lg:col-span-2">
            <p className="eyebrow-plain text-[var(--muted)]">Navegación</p>
            <ul className="mt-5 flex flex-col gap-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--muted-strong)] transition-colors duration-200 hover:text-[var(--lime)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow-plain text-[var(--muted)]">Servicios</p>
            <ul className="mt-5 flex flex-col gap-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/#${service.id}`}
                    className="text-sm text-[var(--muted-strong)] transition-colors duration-200 hover:text-[var(--lime)]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow-plain text-[var(--muted)]">Empezar</p>
            <p className="mt-5 text-sm leading-relaxed text-[var(--muted-strong)]">
              Contanos dónde estás hoy y qué querés mover.
            </p>
            <Link href="/#contacto" className="link-arrow mt-5">
              Hablemos
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--hairline)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label">
            © 2026 {site.name}. Todos los derechos reservados.
          </p>
          <a href="#top" className="link-arrow">
            Volver arriba
            <ArrowUp size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
