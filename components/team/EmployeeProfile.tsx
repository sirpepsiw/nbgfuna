import Image from "next/image";
import Link from "next/link";
import { X, CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import type { CSSProperties } from "react";
import type { TeamMember } from "@/lib/team";

type EmployeeProfileProps = {
  member: TeamMember;
  index: number;
  total: number;
  prev: TeamMember;
  next: TeamMember;
  variant: "modal" | "page";
  titleId: string;
};

export function EmployeeProfile({
  member,
  index,
  total,
  prev,
  next,
  variant,
  titleId,
}: EmployeeProfileProps) {
  const focalStyle = {
    "--fx": `${member.focal.x}%`,
    "--fy": `${member.focal.y}%`,
    "--zoom": member.focal.zoom,
  } as CSSProperties;

  return (
    <article className="team-profile" data-variant={variant}>
      <div className="team-photo-frame team-profile-photo" style={focalStyle}>
        <Image
          src={member.photo}
          alt={member.photoAlt}
          fill
          sizes="(min-width: 768px) 420px, 92vw"
          className="team-photo"
        />
        <span className="team-photo-scan" aria-hidden="true" />
        <span className="team-photo-fade" aria-hidden="true" />
      </div>

      <div className="team-profile-body">
        <p className="mono-label text-[var(--lime)]">{member.role}</p>
        <h2 id={titleId} className="display team-profile-name">
          {member.name}
        </h2>
        <p className="team-profile-bio">{member.bio}</p>

        <ul className="team-profile-focus" aria-label="Áreas de enfoque">
          {member.focus.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>

        <div className="team-profile-footer">
          <Link
            href={`/equipo/${prev.slug}`}
            scroll={false}
            prefetch
            replace={variant === "modal"}
            className="team-nav-btn"
            aria-label={`Perfil anterior: ${prev.firstName} ${prev.lastName}`}
          >
            <CaretLeft size={16} weight="bold" aria-hidden="true" />
            {prev.firstName}
          </Link>

          <span className="mono-label">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          <Link
            href={`/equipo/${next.slug}`}
            scroll={false}
            prefetch
            replace={variant === "modal"}
            className="team-nav-btn"
            aria-label={`Perfil siguiente: ${next.firstName} ${next.lastName}`}
          >
            {next.firstName}
            <CaretRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {variant === "page" && (
        <Link href="/#equipo" className="team-modal-close" aria-label="Volver al equipo">
          <X size={17} weight="bold" aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
