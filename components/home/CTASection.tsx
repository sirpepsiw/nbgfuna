import Link from "next/link";
import { ArrowUpRight, ArrowRight, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/site";

export function CTASection() {
  return (
    <section id="contacto" className="cta-band">
      <div className="container-x relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="eyebrow-plain text-[rgba(5,6,7,0.65)]">Siguiente paso</span>
            <h2 className="display mt-4 text-[clamp(2.6rem,7vw,6rem)] text-[var(--bg)]">
              ¿Listo para dejar
              <br />
              de publicar por publicar?
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-[rgba(5,6,7,0.78)] sm:text-base">
              Contanos dónde está tu marca hoy y qué querés mover. Te respondemos con un
              diagnóstico inicial y un próximo paso concreto.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={`mailto:${site.email}?subject=Quiero%20mi%20diagn%C3%B3stico`}
                className="btn btn-dark"
              >
                <EnvelopeSimple size={17} weight="bold" aria-hidden="true" />
                Escribinos
              </a>
              <Link
                href="/blog"
                className="btn border border-[rgba(5,6,7,0.35)] bg-transparent text-[var(--bg)] hover:bg-[rgba(5,6,7,0.08)]"
              >
                Leer el blog
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>

            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-flex items-center gap-2 font-heading text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-[rgba(5,6,7,0.7)] transition-colors duration-200 hover:text-[var(--bg)]"
            >
              {site.email}
              <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
