"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { List, X, ArrowUpRight } from "@phosphor-icons/react";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setOpen(false);
    window.addEventListener("popstate", closeMenu);
    window.addEventListener("hashchange", closeMenu);

    return () => {
      window.removeEventListener("popstate", closeMenu);
      window.removeEventListener("hashchange", closeMenu);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/blog" && pathname.startsWith("/blog") ? "page" : undefined;

  return (
    <header className="glass-bar sticky top-0 z-50">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={isCurrent(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <Link href="/#contacto" className="btn btn-primary btn-sm">
              Diagnóstico gratis
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex size-11 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[rgba(215,255,0,0.05)] text-[var(--lime)] transition-colors duration-200 hover:bg-[rgba(215,255,0,0.1)] lg:hidden"
          >
            {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-[var(--line)] bg-[rgba(5,6,7,0.98)] backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Navegación móvil" className="container-x flex flex-col py-8">
            {site.nav.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-[var(--hairline)] py-5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="mono-label text-[var(--lime)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-2xl font-extrabold uppercase tracking-tight text-white">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  weight="bold"
                  aria-hidden="true"
                  className="text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--lime)]"
                />
              </Link>
            ))}

            <Link
              href="/#contacto"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-8 w-full"
            >
              Agenda tu diagnóstico
              <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
            </Link>

            <a
              href={`mailto:${site.email}`}
              className="mt-6 text-center font-heading text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)] transition-colors duration-200 hover:text-[var(--lime)]"
            >
              {site.email}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
