import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pulse } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";

const heroFacts = [
  { label: "Frentes", value: "04" },
  { label: "Plataformas", value: "Meta · TikTok" },
  { label: "Ritmo", value: "Semanal" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="chip">
                <Pulse size={13} weight="bold" aria-hidden="true" />
                Estudio digital
              </span>
              <span className="mono-label">Contenido · Paid · Branding · Datos</span>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="display mt-7 text-[clamp(3.5rem,9.4vw,8.4rem)] text-white">
              <span className="block">Menos ruido.</span>
              <span className="block text-[var(--lime)]">Más señal.</span>
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="lead mt-7 max-w-xl">
              Convertimos tu presencia en redes en un sistema de crecimiento: contenido con
              intención, campañas con lectura y una marca que se reconoce sin explicarse.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/#contacto" className="btn btn-primary">
                Agenda tu diagnóstico
                <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
              </Link>
              <Link href="/blog" className="btn btn-ghost">
                Leer el blog
                <ArrowRight size={17} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-[var(--hairline)] pt-6">
              {heroFacts.map((fact) => (
                <div key={fact.label} className="border-l border-[var(--line)] pl-4 first:border-l-0 first:pl-0">
                  <dt className="mono-label">{fact.label}</dt>
                  <dd className="mt-2 font-heading text-[0.8rem] font-extrabold uppercase tracking-[0.06em] text-white sm:text-sm">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={160} className="lg:col-span-5">
          <SignalPanel />
        </Reveal>
      </div>
    </section>
  );
}

function SignalPanel() {
  const bars = [
    { x: 28, h: 34 },
    { x: 78, h: 58 },
    { x: 128, h: 44 },
    { x: 178, h: 86 },
    { x: 228, h: 70 },
    { x: 278, h: 112 },
    { x: 328, h: 96 },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
      <div className="absolute -inset-3 rounded-[18px] bg-[radial-gradient(circle_at_70%_20%,rgba(215,255,0,0.14),transparent_65%)] blur-xl" aria-hidden="true" />

      <div className="card card-panel scanlines relative overflow-hidden p-5 sm:p-6">
        <span className="pointer-events-none absolute left-3 top-3 size-3 border-l border-t border-[var(--line-strong)]" aria-hidden="true" />
        <span className="pointer-events-none absolute right-3 top-3 size-3 border-r border-t border-[var(--line-strong)]" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-3 left-3 size-3 border-b border-l border-[var(--line-strong)]" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-3 right-3 size-3 border-b border-r border-[var(--line-strong)]" aria-hidden="true" />

        <div className="flex items-center justify-between gap-3">
          <span className="mono-label">FNB / SIGNAL_01</span>
          <span className="mono-label inline-flex items-center gap-2 text-[var(--lime)]">
            <span className="size-1.5 rounded-full bg-[var(--lime)] shadow-[0_0_8px_rgba(215,255,0,0.8)]" />
            En vivo
          </span>
        </div>

        <div className="mt-5 overflow-hidden rounded-[6px] border border-[var(--hairline)] bg-[rgba(5,6,7,0.62)] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="mono-label">Alcance orgánico</p>
              <p className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-white">
                +38,4%
              </p>
            </div>
            <span className="chip">90 días</span>
          </div>

          <svg
            viewBox="0 0 360 220"
            role="img"
            aria-label="Gráfico ilustrativo de crecimiento de alcance con anillos de señal y barras ascendentes"
            className="mt-4 w-full"
          >
            <defs>
              <linearGradient id="signal-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d7ff00" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#d7ff00" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
              <path d="M0 55H360M0 110H360M0 165H360" />
              <path d="M90 0V220M180 0V220M270 0V220" />
            </g>

            <g fill="none" stroke="#d7ff00" strokeWidth="1">
              <circle cx="180" cy="110" r="42" strokeOpacity="0.22" />
              <circle cx="180" cy="110" r="74" strokeOpacity="0.16" />
              <circle cx="180" cy="110" r="106" strokeOpacity="0.1" />
              <circle className="ring-pulse" cx="180" cy="110" r="58" strokeOpacity="0.4" />
              <circle className="ring-pulse ring-pulse-delay" cx="180" cy="110" r="92" strokeOpacity="0.3" />
            </g>

            <g fill="#d7ff00">
              {bars.map((bar, index) => (
                <rect
                  key={bar.x}
                  className="bar-grow"
                  style={{ animationDelay: `${index * 90}ms` }}
                  x={bar.x}
                  y={196 - bar.h}
                  width="14"
                  height={bar.h}
                  rx="1"
                  opacity={0.28 + index * 0.1}
                />
              ))}
            </g>

            <path
              d="M20 182C56 176 76 168 104 154C132 140 150 144 178 128C206 112 224 108 252 90C280 72 304 70 340 48V196H20Z"
              fill="url(#signal-fill)"
            />
            <path
              d="M20 182C56 176 76 168 104 154C132 140 150 144 178 128C206 112 224 108 252 90C280 72 304 70 340 48"
              fill="none"
              stroke="#d7ff00"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="340" cy="48" r="4.5" fill="#d7ff00" />
            <circle cx="340" cy="48" r="9" fill="none" stroke="#d7ff00" strokeOpacity="0.4" />
          </svg>

          <div className="mt-1 flex items-center justify-between">
            <span className="mono-label">Ene</span>
            <span className="mono-label">Mar</span>
            <span className="mono-label">May</span>
            <span className="mono-label text-[var(--lime)]">Jul</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { label: "Retención", value: "45%" },
            { label: "Guardados", value: "+2,1x" },
            { label: "Conv. iniciadas", value: "128" },
          ].map((metric) => (
            <div key={metric.label} className="card-inset p-3">
              <p className="mono-label text-[0.58rem]">{metric.label}</p>
              <p className="mt-1 font-heading text-sm font-extrabold text-white">{metric.value}</p>
            </div>
          ))}
        </div>

        <p className="mono-label mt-4 text-[0.58rem] leading-relaxed">
          Visual ilustrativo del sistema. Los datos reales se definen con cada marca.
        </p>
      </div>
    </div>
  );
}
