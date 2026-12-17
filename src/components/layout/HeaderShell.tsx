"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { BookButton } from "@/components/lead/ActionButtons";
import { LanguageSwitcher } from "./LanguageSwitcher";

export type NavItem = { href: string; label: string };
export type PhoneItem = { label: string; e164: string; display: string; branch: string };

/** Sticky header that compacts on scroll + full-screen mobile menu. */
export function HeaderShell({
  logo,
  nav,
  menuNav,
  phones,
}: {
  logo: ReactNode;
  /** desktop nav (6 items) */
  nav: NavItem[];
  /** full-screen mobile menu (all items) */
  menuNav: NavItem[];
  phones: PhoneItem[];
}) {
  const t = useTranslations("common");
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const d = menuRef.current;
    if (!d) return;
    if (menuOpen && !d.open) {
      d.showModal();
      document.documentElement.classList.add("scroll-locked");
    } else if (!menuOpen && d.open) d.close();
  }, [menuOpen]);

  const main = phones[0];
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-white/95 backdrop-blur-md transition-[border-color,box-shadow] supports-[backdrop-filter]:bg-white/85",
        compact ? "border-line shadow-[0_4px_20px_-12px_rgb(11_31_51/0.25)]" : "border-transparent",
      )}
    >
      <div
        className={cn(
          "container-x flex items-center gap-4 transition-[height] duration-200",
          compact ? "h-16" : "h-[4.5rem] lg:h-20",
        )}
      >
        {logo}
        <nav aria-label={t("menu")} className="ml-4 hidden flex-1 xl:block">
          <ul className="flex items-center">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={pathname === n.href ? "page" : undefined}
                  className="inline-flex min-h-11 items-center rounded-lg px-2.5 text-[0.9375rem] font-medium whitespace-nowrap text-ink hover:bg-brand-50 hover:text-brand-700 aria-[current=page]:text-brand-600"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          {main ? (
            <a
              href={`tel:${main.e164}`}
              data-event="call_click"
              data-branch={main.branch}
              className="hidden min-h-11 flex-col justify-center rounded-lg px-2 leading-tight whitespace-nowrap hover:bg-brand-50 lg:flex"
            >
              <span className="flex items-center gap-1.5 font-semibold tabular-nums">
                <Phone aria-hidden className="size-4 text-brand-600" />
                {main.display}
              </span>
              <span className="text-[0.75rem] text-ink-muted">
                {main.label} · {t("reception")} 24/7
              </span>
            </a>
          ) : null}
          <LanguageSwitcher className="hidden min-[360px]:flex" />
          <span className="hidden md:block">
            <BookButton size="sm" testId="header-book">
              {t("book")}
            </BookButton>
          </span>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-line xl:hidden"
            aria-label={t("openMenu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </div>

      <dialog
        id="mobile-menu"
        ref={menuRef}
        aria-label={t("menu")}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 backdrop:bg-transparent open:flex open:flex-col"
        onClose={() => {
          document.documentElement.classList.remove("scroll-locked");
          setMenuOpen(false);
        }}
      >
        <div className="container-x flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line">
          {logo}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-line"
            aria-label={t("closeMenu")}
            onClick={() => menuRef.current?.close()}
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="container-x flex-1 overflow-y-auto py-4 pb-safe">
          <nav aria-label={t("menu")}>
            <ul className="divide-y divide-line">
              {menuNav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => menuRef.current?.close()}
                    className="flex min-h-14 items-center text-xl font-semibold"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 space-y-2">
            <p className="text-sm font-semibold text-ink-muted">{t("phones")} · 24/7</p>
            {phones.map((p) => (
              <a
                key={p.e164}
                href={`tel:${p.e164}`}
                data-event="call_click"
                data-branch={p.branch}
                className="flex min-h-12 items-center justify-between rounded-xl border border-line px-4"
              >
                <span className="font-medium">{p.label}</span>
                <span className="font-semibold tabular-nums text-brand-600">{p.display}</span>
              </a>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4">
            <LanguageSwitcher />
            <BookButton className="flex-1" testId="menu-book">
              {t("book")}
            </BookButton>
          </div>
        </div>
      </dialog>
    </header>
  );
}
