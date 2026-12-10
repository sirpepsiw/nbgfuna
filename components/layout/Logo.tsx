import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className = "", compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Funa NBG — Inicio"
      className={`group inline-flex items-center ${className}`}
    >
      <Image
        src="/funalogo.png"
        alt="Funa NBG"
        width={2167}
        height={726}
        priority
        sizes={compact ? "96px" : "120px"}
        className={`w-auto transition-opacity duration-200 group-hover:opacity-80 ${
          compact ? "h-8" : "h-10"
        }`}
      />
    </Link>
  );
}
