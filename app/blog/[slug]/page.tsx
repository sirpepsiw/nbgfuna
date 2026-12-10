import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarBlank,
  Clock,
} from "@phosphor-icons/react/dist/ssr";
import { PostCard } from "@/components/blog/PostCard";
import { ShareButton } from "@/components/blog/ShareButton";
import { CTASection } from "@/components/home/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import {
  getPostBySlug,
  getRelatedPosts,
  posts,
  slugifyHeading,
  type Block,
} from "@/lib/posts";
import { site } from "@/lib/site";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Artículo no encontrado" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

function ArticleBody({ content }: { content: Block[] }) {
  return (
    <div className="prose-neon">
      {content.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={index} id={slugifyHeading(block.text)}>
                {block.text}
              </h2>
            );
          case "h3":
            return <h3 key={index}>{block.text}</h3>;
          case "p":
            return <p key={index}>{block.text}</p>;
          case "ul":
            return (
              <ul key={index}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote key={index}>
                {block.text}
                {block.cite && (
                  <cite className="mt-3 block font-body text-xs font-normal not-italic text-[var(--muted)]">
                    {block.cite}
                  </cite>
                )}
              </blockquote>
            );
          case "stat":
            return (
              <div
                key={index}
                className="card-inset my-8 flex flex-col gap-1 p-6 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="stat-value text-[clamp(2.2rem,4vw,3.2rem)]">{block.value}</span>
                <span className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
                  {block.label}
                </span>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const toc = post.content
    .filter((block): block is Extract<Block, { type: "h2" }> => block.type === "h2")
    .map((block) => ({ text: block.text, id: slugifyHeading(block.text) }));

  const related = getRelatedPosts(post.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
    articleSection: post.category,
    inLanguage: "es",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="pb-10 pt-8 sm:pt-12">
          <div className="container-x">
            <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2">
              <Link href="/" className="mono-label transition-colors hover:text-[var(--lime)]">
                Inicio
              </Link>
              <span className="mono-label text-[rgba(255,255,255,0.25)]">/</span>
              <Link href="/blog" className="mono-label transition-colors hover:text-[var(--lime)]">
                Blog
              </Link>
              <span className="mono-label text-[rgba(255,255,255,0.25)]">/</span>
              <span className="mono-label text-[var(--lime)]">{post.category}</span>
            </nav>

            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <Reveal>
                  <span className="chip">{post.category}</span>
                  <h1 className="display mt-5 text-[clamp(2.5rem,5.8vw,5.2rem)] text-white">
                    {post.title}
                  </h1>
                </Reveal>
                <Reveal delay={80}>
                  <p className="lead mt-6 max-w-3xl">{post.excerpt}</p>
                </Reveal>
              </div>

              <Reveal delay={120} className="lg:col-span-4">
                <div className="card p-5">
                  <p className="mono-label text-[var(--lime)]">Ficha</p>
                  <dl className="mt-4 flex flex-col gap-3 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[var(--muted)]">Autor</dt>
                      <dd className="font-heading text-xs font-bold text-white">{post.author}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[var(--muted)]">Rol</dt>
                      <dd className="font-heading text-xs font-bold text-white">{post.role}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[var(--muted)]">Publicado</dt>
                      <dd className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-white">
                        <CalendarBlank size={13} weight="bold" aria-hidden="true" />
                        {post.displayDate}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[var(--muted)]">Lectura</dt>
                      <dd className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-white">
                        <Clock size={13} weight="bold" aria-hidden="true" />
                        {post.readingTime}
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>

            <Reveal delay={80}>
              <div
                className="cover-art mt-10 aspect-[21/9] w-full"
                data-variant={post.cover}
              >
                <span className="cover-mark">
                  <span>
                    {post.category}
                    <br />
                    <span className="text-[var(--lime)]">Funa NBG</span>
                  </span>
                </span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="container-x pb-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow-plain text-[var(--muted)]">En este artículo</p>
                <nav aria-label="Índice del artículo" className="mt-4">
                  <ol className="flex flex-col gap-3 border-l border-[var(--hairline)] pl-4">
                    {toc.map((item, index) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="group flex gap-2 text-sm leading-snug text-[var(--muted)] transition-colors duration-200 hover:text-[var(--lime)]"
                        >
                          <span className="mono-label text-[0.55rem] text-[var(--lime)]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{item.text}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="mt-7 border-t border-[var(--hairline)] pt-5">
                  <p className="eyebrow-plain mb-3 text-[var(--muted)]">Compartir</p>
                  <ShareButton />
                </div>

                <Link href="/blog" className="link-arrow mt-7">
                  <ArrowLeft size={14} weight="bold" aria-hidden="true" />
                  Volver al blog
                </Link>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <div className="max-w-[720px]">
                <ArticleBody content={post.content} />

                <div className="card-inset mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="mono-label text-[var(--lime)]">Escrito por</p>
                    <p className="mt-2 font-heading text-sm font-extrabold text-white">
                      {post.author}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">{post.role}</p>
                  </div>
                  <Link href="/#contacto" className="btn btn-ghost btn-sm shrink-0">
                    Hablemos de tu caso
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-[var(--hairline)] pb-[var(--section-y)] pt-16">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Seguir leyendo</span>
              <h2 className="h2 mt-4 text-white">Otros artículos</h2>
            </div>
            <Link href="/blog" className="link-arrow">
              Ver todos
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {related.map((relatedPost) => (
              <PostCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
