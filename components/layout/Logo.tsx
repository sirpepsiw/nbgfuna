import Link from "next/link";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className = "", compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span className="relative grid size-10 place-items-center rounded-[6px] border border-[var(--line-strong)] bg-[rgba(215,255,0,0.06)] transition-colors duration-200 group-hover:bg-[rgba(215,255,0,0.12)]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 18V12" stroke="var(--lime)" strokeWidth="2.6" strokeLinecap="square" />
          <path d="M12 18V6" stroke="var(--lime)" strokeWidth="2.6" strokeLinecap="square" />
          <path d="M19 18V14" stroke="var(--lime)" strokeWidth="2.6" strokeLinecap="square" />
          <path d="M3 21H21" stroke="var(--lime)" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[0.86rem] font-extrabold tracking-[0.08em] text-white">
          FUNA NBG
        </span>
        {!compact && (
          <span className="mt-1 font-heading text-[0.55rem] font-bold tracking-[0.28em] text-[var(--lime)]">
            DIGITAL
          </span>
        )}
      </span>
    </Link>
  );
}
