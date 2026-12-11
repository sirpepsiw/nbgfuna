"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { CSSProperties, PointerEvent } from "react";
import type { TeamMember } from "@/lib/team";

type TeamCardProps = {
  member: TeamMember;
  index: number;
};

const TILT_MAX_DEG = 6;

function setTilt(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width;
  const py = (event.clientY - rect.top) / rect.height;

  card.style.setProperty("--px", `${(px * 100).toFixed(2)}%`);
  card.style.setProperty("--py", `${(py * 100).toFixed(2)}%`);
  card.style.setProperty("--rx", `${((0.5 - py) * TILT_MAX_DEG).toFixed(2)}deg`);
  card.style.setProperty("--ry", `${((px - 0.5) * TILT_MAX_DEG).toFixed(2)}deg`);
}

function resetTilt(event: PointerEvent<HTMLAnchorElement>) {
  const card = event.currentTarget;
  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
  card.style.setProperty("--px", "50%");
  card.style.setProperty("--py", "50%");
}

export function TeamCard({ member, index }: TeamCardProps) {
  const focalStyle = {
    "--fx": `${member.focal.x}%`,
    "--fy": `${member.focal.y}%`,
    "--zoom": member.focal.zoom,
  } as CSSProperties;

  return (
    <Link
      href={`/equipo/${member.slug}`}
      scroll={false}
      prefetch
      className="card team-card"
      aria-label={`Ver perfil de ${member.name}`}
      onPointerMove={setTilt}
      onPointerLeave={resetTilt}
    >
      <span className="mono-label team-card-index">
        {String(index).padStart(2, "0")}
      </span>
      <span className="team-card-arrow" aria-hidden="true">
        <ArrowUpRight size={16} weight="bold" />
      </span>

      <span className="team-photo-frame team-card-photo" style={focalStyle}>
        <Image
          src={member.photo}
          alt=""
          fill
          sizes="(min-width: 768px) 33vw, 85vw"
          className="team-photo"
        />
        <span className="team-photo-glare" aria-hidden="true" />
        <span className="team-photo-fade" aria-hidden="true" />
      </span>

      <span className="team-card-body">
        <span className="mono-label text-[var(--lime)]">{member.role}</span>
        <h3 className="display team-card-name">{member.name}</h3>
        <span className="team-card-teaser">{member.bio}</span>
        <span className="team-card-cta">
          Ver perfil
          <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
