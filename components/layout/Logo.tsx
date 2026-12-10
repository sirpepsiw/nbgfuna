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
        width={150}
        height={100}
        priority
        sizes={compact ? "48px" : "66px"}
        className={`w-auto transition-opacity duration-200 group-hover:opacity-80 ${
          compact ? "h-8" : "h-10"
        }`}
      />
    </Link>
  );
}
