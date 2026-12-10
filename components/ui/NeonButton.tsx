import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

type NeonButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "dark";
  size?: "md" | "sm";
  className?: string;
  withArrow?: boolean;
};

export function NeonButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  withArrow = false,
}: NeonButtonProps) {
  const classes = [
    "btn",
    variant === "primary" ? "btn-primary" : variant === "dark" ? "btn-dark" : "btn-ghost",
    size === "sm" ? "btn-sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowUpRight
          size={16}
          weight="bold"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      )}
    </>
  );

  if (href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={`${classes} group/btn`}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${classes} group/btn`}>
      {content}
    </Link>
  );
}
