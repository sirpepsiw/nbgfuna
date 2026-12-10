import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { CTASection } from "@/components/home/CTASection";
import { Logo } from "@/components/layout/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "DMCA — Marca y contenido",
  description:
    "Política de propiedad intelectual de Funa NBG Digital. Cómo presentar una notificación de infracción DMCA sobre marca o contenido y cómo contactar a nuestro agente designado.",
  alternates: { canonical: "/dmca" },
  openGraph: {
    type: "website",
    title: "DMCA — Marca y contenido · Funa NBG Digital",
    description:
      "Política de propiedad intelectual de Funa NBG Digital. Notificaciones de infracción DMCA sobre marca o contenido.",
    url: "/dmca",
  },
  twitter: {
    card: "summary_large_image",
    title: "DMCA — Marca y contenido · Funa NBG Digital",
    description:
      "Política de propiedad intelectual de Funa NBG Digital. Notificaciones de infracción DMCA sobre marca o contenido.",
  },
};

export default function DmcaPage() {
  return (
    <>
      <section className="pb-4 pt-8 sm:pt-12">
        <div className="container-x">
          <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2">
            <Link href="/" className="mono-label transition-colors hover:text-[var(--lime)]">
              Inicio
            </Link>
            <span className="mono-label text-[rgba(255,255,255,0.25)]">/</span>
            <span className="mono-label text-[var(--lime)]">DMCA</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <Reveal>
              <span className="chip">Propiedad intelectual</span>
              <h1 className="display mt-5 text-[clamp(2.5rem,5.8vw,5.2rem)] text-white">
                DMCA — Marca y contenido
              </h1>
            </Reveal>
            <Reveal delay={80}>
              <p className="lead mt-6">
                En {site.name} respetamos los derechos de propiedad intelectual de terceros y
                esperamos el mismo respeto por nuestra marca y nuestro contenido. Esta página
                explica cómo reportar una presunta infracción y cómo ejercer tus derechos.
              </p>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="card-inset mt-10 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-[6px] border border-[var(--line-strong)] bg-[rgba(215,255,0,0.06)]">
                  <ShieldCheck size={22} weight="bold" aria-hidden="true" className="text-[var(--lime)]" />
                </span>
                <div>
                  <p className="mono-label text-[var(--lime)]">Agente designado DMCA</p>
                  <a
                    href={`mailto:${site.dmcaEmail}`}
                    className="mt-2 inline-flex items-center gap-2 font-heading text-sm font-extrabold text-white transition-colors duration-200 hover:text-[var(--lime)]"
                  >
                    {site.dmcaEmail}
                  </a>
                </div>
              </div>
              <a href={`mailto:${site.dmcaEmail}`} className="btn btn-primary btn-sm shrink-0">
                Enviar notificación
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-x flex justify-center py-10 sm:py-14">
        <Logo />
      </div>

      <div className="container-x pb-16">
        <div className="max-w-[720px] prose-neon">
          <h2 id="alcance">1. Alcance de esta política</h2>
          <p>
            Esta política cubre todos los elementos de identidad y contenido publicados en{" "}
            {site.url}: la marca <strong>Funa NBG</strong> y sus variantes, el logotipo, la
            identidad visual y verbal, textos, artículos del blog, diseños, piezas de contenido
            para redes sociales, material audiovisual y cualquier otro trabajo original del
            estudio.
          </p>
          <p>
            También aplicamos el mismo estándar al contenido de terceros que pudiera aparecer en
            nuestro sitio: si creés que un material tuyo fue publicado sin autorización,
            podés presentar una notificación por el mismo canal.
          </p>

          <h2 id="notificacion">2. Cómo presentar una notificación de infracción</h2>
          <p>
            Si sos titular de derechos —o representás al titular— y creés que nuestra marca o
            alguno de nuestros contenidos infringe tus derechos, enviá una notificación a{" "}
            <a href={`mailto:${site.dmcaEmail}`}>{site.dmcaEmail}</a> con asunto{" "}
            <em>&ldquo;Notificación DMCA&rdquo;</em>. Para que podamos procesarla, incluí los
            siguientes elementos:
          </p>
          <ul>
            <li>Identificación del trabajo o marca protegida que presuntamente se infringió.</li>
            <li>URL exacta del material presuntamente infractor dentro de nuestro sitio.</li>
            <li>Tus datos de contacto completos (nombre, dirección, teléfono y correo).</li>
            <li>Declaración de buena fe de que el uso no está autorizado por el titular ni por la ley.</li>
            <li>
              Declaración de exactitud bajo pena de perjurio y acreditación de tu autoridad para
              actuar en nombre del titular.
            </li>
            <li>Tu firma física o electrónica.</li>
          </ul>

          <h2 id="procedimiento">3. Nuestro procedimiento de atención</h2>
          <p>
            Al recibir una notificación completa y válida, la revisamos y acusamos recibo dentro
            de un plazo razonable. Si verificamos la infracción, retiramos o modificamos el
            material de forma expedita y te notificamos por correo la acción tomada. Si la
            notificación está incompleta, te pediremos la información faltante antes de
            continuar.
          </p>
          <blockquote>
            Las notificaciones frívolas o presentadas con conocimiento de que la infracción no
            existe pueden generar responsabilidad por daños, incluyendo costos legales y
            honorarios, conforme a la sección 512(f) del DMCA.
          </blockquote>

          <h2 id="contra-notificacion">4. Contra-notificación</h2>
          <p>
            Si tu contenido fue retirado por error o identificación equivocada, podés enviarnos
            una contra-notificación al mismo correo con: tu firma, identificación del material
            retirado y su ubicación previa, una declaración bajo pena de perjurio de buena fe de
            que la remoción fue un error, tus datos de contacto y tu consentimiento a la
            jurisdicción del tribunal competente. Evaluamos toda contra-notificación con el
            mismo criterio de neutralidad.
          </p>

          <h2 id="usos">5. Uso de nuestra marca y contenido</h2>
          <p>
            La marca Funa NBG, el logotipo y el contenido de este sitio están protegidos. No está
            permitido reproducirlos, distribuirlos ni crear obras derivadas sin autorización
            previa y por escrito. Si querés citar un artículo, usar nuestro material en prensa o
            establecer una colaboración, escribinos a{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> y lo resolvemos rápido.
          </p>
        </div>
      </div>

      <section className="border-t border-[var(--hairline)] pb-[var(--section-y)] pt-16">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Seguir explorando</span>
              <h2 className="h2 mt-4 text-white">¿Necesitás algo más?</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Link href="/" className="card group p-6 transition-colors duration-200">
              <span className="link-arrow">
                <ArrowLeft size={14} weight="bold" aria-hidden="true" className="rotate-90" />
                Volver al inicio
              </span>
            </Link>
            <Link href="/blog" className="card group p-6 transition-colors duration-200">
              <span className="link-arrow">
                Leer el blog
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
