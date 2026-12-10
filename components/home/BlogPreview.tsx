import Link from "next/link";
import { ArrowUpRight, ArrowRight, Clock } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { posts } from "@/lib/posts";

export function BlogPreview() {
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const secondary = posts.filter((post) => post.slug !== featured.slug).slice(0, 2);

  return (
    <section className="section-y">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Blog"
            title={
              <>
                Ideas para crecer
                <br />
                <span className="text-[var(--lime)]">sin recetas vacías.</span>
              </>
            }
            description="Lo que aprendemos ejecutando: sistemas de contenido, lectura de campañas, marca y métricas que importan."
            actions={
              <Link href="/blog" className="link-arrow">
                Ver todos los artículos
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Link
              href={`/blog/${featured.slug}`}
              className="card card-hover group flex h-full flex-col overflow-hidden"
            >
              <div className="cover-art aspect-[16/9] w-full" data-variant={featured.cover}>
                <span className="absolute left-4 top-4 z-10 chip">{featured.category}</span>
                <span className="cover-mark">
                  <span>{featured.category}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="mono-label">{featured.displayDate}</span>
                  <span className="h-1 w-1 rounded-full bg-[var(--lime)]" aria-hidden="true" />
                  <span className="mono-label inline-flex items-center gap-1.5">
                    <Clock size={12} weight="bold" aria-hidden="true" />
                    {featured.readingTime}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-[clamp(1.25rem,2.4vw,1.9rem)] font-extrabold leading-tight tracking-tight text-white transition-colors duration-200 group-hover:text-[var(--lime)]">
                  {featured.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
                  {featured.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                  <span className="mono-label">
                    {featured.author} · {featured.role}
                  </span>
                  <span className="link-arrow">
                    Leer
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {secondary.map((post, index) => (
              <Reveal key={post.slug} delay={90 + index * 80} className="flex-1">
                <Link
                  href={`/blog/${post.slug}`}
                  className="card card-hover group flex h-full gap-4 p-4 sm:p-5"
                >
                  <div
                    className="cover-art relative h-24 w-24 shrink-0 sm:h-28 sm:w-28"
                    data-variant={post.cover}
                    aria-hidden="true"
                  >
                    <span className="absolute inset-0 z-10 grid place-items-center">
                      <span className="font-display text-lg leading-none text-white/80">
                        {String(index + 2).padStart(2, "0")}
                      </span>
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-col">
                    <span className="mono-label text-[var(--lime)]">{post.category}</span>
                    <h3 className="mt-2 font-heading text-base font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-[var(--lime)]">
                      {post.title}
                    </h3>
                    <div className="mt-auto flex items-center gap-2 pt-4">
                      <span className="mono-label">{post.readingTime}</span>
                      <span className="h-1 w-1 rounded-full bg-[var(--lime)]" aria-hidden="true" />
                      <span className="mono-label">{post.displayDate}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}

            <Reveal delay={240}>
              <div className="card-inset flex flex-col gap-3 p-5">
                <p className="mono-label text-[var(--lime)]">Newsletter</p>
                <p className="text-sm leading-relaxed text-[var(--muted-strong)]">
                  Una idea accionable por mes. Sin relleno, sin promesas de viralidad.
                </p>
                <a
                  href={`mailto:hola@funanbg.digital?subject=Suscribirme%20al%20newsletter`}
                  className="link-arrow"
                >
                  Suscribirme
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
