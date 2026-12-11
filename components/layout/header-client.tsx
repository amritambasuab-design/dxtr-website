"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { ServiceIcon } from "@/components/service-icon";
import type { NavLink, headerCopy as HeaderCopy, megaMenu } from "@/content/navigation";
import type { ServiceIcon as IconName } from "@/content/services";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";

export type MenuGroup = {
  id: string;
  label: string;
  description: string;
  items: { href: string; name: string; summary: string; icon: IconName }[];
};

type Props = {
  nav: (NavLink & { mega?: "services" })[];
  cta: NavLink;
  groups: MenuGroup[];
  intro: (typeof megaMenu)["intro"];
  copy: typeof HeaderCopy;
  darkRoutes: string[];
};

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Sticky site header.
 * Desktop: disclosure-pattern mega-menu for Services (button + panel, Escape and
 * outside click close it, focus returns to the button).
 * Mobile: native <dialog> drawer, which traps focus and closes on Escape.
 */
export function HeaderClient({ nav, cta, groups, intro, copy, darkRoutes }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const panelId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation: reset state during render, then close the native dialog.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMegaOpen(false);
  }
  useEffect(() => {
    drawer.current?.close();
  }, [pathname]);

  const closeMega = useCallback((returnFocus: boolean) => {
    setMegaOpen(false);
    if (returnFocus) megaButton.current?.focus();
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMega(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeMega(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [megaOpen, closeMega]);

  const dark = darkRoutes.includes(pathname) && !scrolled && !megaOpen;

  return (
    <header
      ref={headerRef}
      data-tone={dark ? "dark" : "light"}
      className={cn(
        "sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300",
        dark
          ? "border-b border-transparent"
          : "border-b border-line bg-surface/92 backdrop-blur-md supports-[backdrop-filter]:bg-surface/80",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label={copy.homeLabel} className="shrink-0 rounded-xs">
          <Logo />
        </Link>

        <nav aria-label={copy.mainNavLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              item.mega ? (
                <li key={item.href}>
                  <button
                    ref={megaButton}
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls={panelId}
                    onClick={() => setMegaOpen((o) => !o)}
                    className={cn(
                      "inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[0.94rem] font-medium transition-colors hover:bg-fg/[0.06]",
                      (megaOpen || isActive(pathname, item.href)) && "text-accent-ink",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-4 transition-transform duration-300",
                        megaOpen && "rotate-180",
                      )}
                    />
                  </button>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="inline-flex h-10 items-center rounded-full px-3.5 text-[0.94rem] font-medium transition-colors hover:bg-fg/[0.06] aria-[current=page]:text-accent-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href={cta.href} className={buttonClasses("primary", "md", "hidden sm:inline-flex")}>
            {cta.label}
          </Link>
          <button
            type="button"
            onClick={() => drawer.current?.showModal()}
            className="inline-flex size-11 items-center justify-center rounded-full hover:bg-fg/[0.06] lg:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
            <span className="sr-only">{copy.openMenu}</span>
          </button>
        </div>
      </div>

      {/* Desktop mega-menu panel */}
      <div
        id={panelId}
        hidden={!megaOpen}
        className="absolute inset-x-0 top-full hidden border-b border-line bg-raised shadow-lg lg:block"
      >
        <div className="container-page grid grid-cols-12 gap-8 py-10">
          <div className="col-span-3 flex flex-col gap-4 border-r border-line pr-8">
            <p className="font-display text-3xl">{intro.title}</p>
            <p className="text-muted">{intro.body}</p>
            <div className="mt-auto flex flex-col gap-3 pt-6">
              <Link href={intro.link.href} className={buttonClasses("link")}>
                {intro.link.label}
                <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </Link>
              <Link href={intro.journey.href} className={buttonClasses("link")}>
                {intro.journey.label}
                <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
          {groups.map((group) => (
            <div key={group.id} className="col-span-3">
              <p className="eyebrow text-accent-ink">{group.label}</p>
              <p className="mt-1 text-xs text-muted">{group.description}</p>
              <ul className="mt-5 flex flex-col gap-1">
                {group.items.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      aria-current={pathname === s.href ? "page" : undefined}
                      className="group -mx-3 flex gap-3 rounded-md p-3 transition-colors hover:bg-surface-alt aria-[current=page]:bg-surface-alt"
                    >
                      <ServiceIcon
                        name={s.icon}
                        className="mt-0.5 size-5 shrink-0 text-accent-ink"
                      />
                      <span>
                        <span className="block font-medium group-hover:underline group-hover:decoration-accent-ink group-hover:underline-offset-4">
                          {s.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">{s.summary}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile drawer */}
      <dialog
        ref={drawer}
        aria-label={copy.mobileNavLabel}
        data-tone="light"
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-surface p-0 text-fg backdrop:bg-ink/50 open:flex open:flex-col"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="flex h-18 shrink-0 items-center justify-between border-b border-line px-[var(--spacing-gutter)]">
          <Logo />
          <button
            type="button"
            onClick={() => drawer.current?.close()}
            className="inline-flex size-11 items-center justify-center rounded-full hover:bg-fg/[0.06]"
          >
            <X aria-hidden="true" className="size-5" />
            <span className="sr-only">{copy.closeMenu}</span>
          </button>
        </div>
        <nav
          aria-label={copy.mobileNavLabel}
          className="flex-1 overflow-y-auto px-[var(--spacing-gutter)] py-6"
        >
          <ul className="flex flex-col">
            {nav.map((item) =>
              item.mega ? (
                <li key={item.href} className="border-b border-line">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className="size-5 transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <div className="flex flex-col gap-6 pb-6">
                      {groups.map((group) => (
                        <div key={group.id}>
                          <p className="eyebrow text-accent-ink">{group.label}</p>
                          <ul className="mt-2">
                            {group.items.map((s) => (
                              <li key={s.href}>
                                <Link
                                  href={s.href}
                                  className="flex items-center gap-3 py-2.5"
                                  aria-current={pathname === s.href ? "page" : undefined}
                                >
                                  <ServiceIcon name={s.icon} className="size-5 text-accent-ink" />
                                  {s.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link href={item.href} className={buttonClasses("link", "md", "self-start")}>
                        {intro.link.label}
                      </Link>
                    </div>
                  </details>
                </li>
              ) : (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="block py-4 text-lg font-medium aria-[current=page]:text-accent-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li className="border-b border-line">
              <Link href="/contact" className="block py-4 text-lg font-medium">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div className="shrink-0 border-t border-line p-[var(--spacing-gutter)]">
          <Link href={cta.href} className={buttonClasses("primary", "lg", "w-full")}>
            {cta.label}
          </Link>
        </div>
      </dialog>
    </header>
  );
}
