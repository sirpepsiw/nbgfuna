import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { Reveal } from "@/components/ui/Reveal";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Sistemas de contenido, paid media, branding y métricas para crecer en redes con criterio. Ideas accionables del equipo de Funa NBG Digital.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog · Funa NBG Digital",
    description:
      "Sistemas de contenido, paid media, branding y métricas para crecer en redes con criterio.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-10 sm:pt-14 lg:pb-16 lg:pt-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="eyebrow">Blog</span>
              <h1 className="display mt-6 text-[clamp(3.2rem,8vw,6.8rem)] text-white">
                Ideas para crecer
                <br />
                <span className="text-[var(--lime)]">con criterio.</span>
              </h1>
            </Reveal>
            <Reveal delay={80}>
              <p className="lead mt-6 max-w-2xl">
                Lo que aprendemos ejecutando: contenido que retiene, campañas con señal,
                marcas que se reconocen y métricas que sostienen decisiones.
              </p>
            </Reveal>
          </div>

          <Reveal delay={140} className="lg:col-span-4">
            <div className="card p-6">
              <p className="mono-label text-[var(--lime)]">FNB / Journal</p>
              <dl className="mt-5 grid grid-cols-3 gap-3">
                <div>
                  <dt className="mono-label text-[0.55rem]">Artículos</dt>
                  <dd className="stat-value mt-2 text-3xl">04</dd>
                </div>
                <div>
                  <dt className="mono-label text-[0.55rem]">Frentes</dt>
                  <dd className="stat-value mt-2 text-3xl">04</dd>
                </div>
                <div>
                  <dt className="mono-label text-[0.55rem]">Relleno</dt>
                  <dd className="stat-value mt-2 text-3xl">00</dd>
                </div>
              </dl>
              <div className="mt-5 border-t border-[var(--hairline)] pt-4">
                <Link href="/#contacto" className="link-arrow">
                  Hablar con el equipo
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-[var(--section-y)]">
        <div className="container-x">
          <Reveal>
            <BlogExplorer posts={posts} />
          </Reveal>

          <Reveal delay={100}>
            <div className="card card-panel mt-14 flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-[6px] border border-[var(--line)] bg-[rgba(215,255,0,0.06)] text-[var(--lime)]">
                  <EnvelopeSimple size={23} weight="bold" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="h3 text-white">Una idea accionable por mes</h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
                    Sin relleno y sin promesas de viralidad. Solo lo que probamos y funciona.
                  </p>
                </div>
              </div>
              <a
                href={`mailto:${site.email}?subject=Suscribirme%20al%20newsletter`}
                className="btn btn-primary shrink-0"
              >
                Suscribirme
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
