import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-x">
        <span className="eyebrow">Error 404</span>
        <h1 className="display mt-6 text-[clamp(4rem,12vw,10rem)] text-white">
          Señal
          <br />
          <span className="text-[var(--lime)]">perdida.</span>
        </h1>
        <p className="lead mt-6 max-w-xl">
          La página que buscás no existe o cambió de lugar. Volvé al inicio o seguí leyendo
          el blog.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            Volver al inicio
          </Link>
          <Link href="/blog" className="btn btn-ghost">
            Ir al blog
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
