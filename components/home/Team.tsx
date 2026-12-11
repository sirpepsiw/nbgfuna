import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeamCard } from "@/components/team/TeamCard";
import { team } from "@/lib/team";

const ghostTrack = Array.from({ length: 2 });

export function Team() {
  return (
    <section id="equipo" className="section-y relative overflow-hidden">
      <div className="team-ghost" aria-hidden="true">
        <div className="team-ghost-track">
          {ghostTrack.map((_, part) => (
            <span key={part} aria-hidden={part === 1}>
              Equipo · Funa NBG · Estrategia · Contenido · Paid media · Datos ·{" "}
            </span>
          ))}
        </div>
      </div>

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            eyebrow="Equipo"
            title={
              <>
                Las personas detrás
                <br />
                <span className="text-[var(--lime)]">del sistema.</span>
              </>
            }
            description="Sin capas intermedias. Quienes definen tu estrategia son los mismos que producen, publican y leen los datos cada semana."
          />
        </Reveal>

        <div className="team-grid mt-12">
          {team.map((member, index) => (
            <Reveal
              key={member.slug}
              delay={100 + index * 90}
              className="team-grid-cell"
            >
              <TeamCard member={member} index={index + 1} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={280}>
          <p className="mono-label mt-8 leading-relaxed">
            Tres personas, un mismo estándar.{" "}
            <a href="#contacto" className="link-arrow">
              Hablar con el equipo
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
