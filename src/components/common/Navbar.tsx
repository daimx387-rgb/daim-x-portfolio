"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Menu, X } from "lucide-react";

import { heroConfig } from "@/config/Hero";
import { navbarConfig } from "@/config/Navbar";

import ThemeSwitch from "./ThemeSwitch";

const homeLink = { label: "Home", href: "/" };

export default function Navbar() {
  const pathname = usePathname();
  const links = [homeLink, ...navbarConfig];
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!navbarRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  return (
    <header
      ref={navbarRef}
      className="sticky top-0 z-20 max-w-full px-4 py-4 sm:py-5"
      style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
    >
      <div className="relative mx-auto flex max-w-200 items-center justify-center">
        <Link
          href="/"
          aria-label={`${heroConfig.brandName} home`}
          title={heroConfig.brandName}
          className="absolute left-0 inline-flex size-11 items-center justify-center transition-transform duration-200 hover:scale-[1.04] focus-visible:ring-2 focus-visible:ring-black/30 focus-visible:outline-none dark:focus-visible:ring-white/60"
        >
          <Image
            src="/images/daim-x-avatar.png"
            alt="DAIM X"
            width={44}
            height={44}
            className="size-full object-cover object-[center_30%]"
            priority
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="ml-14 flex w-[calc(100%-3.5rem)] min-w-0 items-center justify-center gap-0.5 rounded-full border border-black/10 bg-[rgba(255,255,255,0.45)] px-1.5 py-1.5 text-[11px] text-zinc-700 shadow-[0_8px_28px_rgba(15,23,42,0.08)] backdrop-blur-xl backdrop-saturate-150 sm:ml-0 sm:w-auto sm:gap-1 sm:px-2 sm:text-sm dark:border-white/10 dark:bg-[rgba(0,0,0,0.7)] dark:text-white/65 dark:shadow-[0_8px_28px_rgba(0,0,0,0.18)]"
        >
          <div className="hidden shrink-0 items-center gap-0.5 sm:flex sm:gap-1">
            {links.map((item) => {
              return (
                <Link
                  className={`rounded-full px-3 py-1.5 transition-colors duration-200 ${
                    isActive(item.href)
                      ? "bg-black/10 text-zinc-950 dark:bg-white/12 dark:text-white"
                      : "hover:bg-black/5 hover:text-zinc-950 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                  key={item.label}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mx-1 hidden h-5 w-px bg-black/10 sm:block dark:bg-white/10" aria-hidden="true" />
          <ThemeSwitch />
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-full text-zinc-700 transition-colors duration-200 hover:bg-black/5 hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-black/30 focus-visible:outline-none dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-white/60 sm:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </nav>

        <div
          id="mobile-navigation-menu"
          aria-hidden={!menuOpen}
          className={`absolute top-full right-0 left-14 mt-2 origin-top rounded-2xl border border-black/10 bg-[rgba(255,255,255,0.72)] p-2 text-zinc-700 shadow-[0_12px_32px_rgba(15,23,42,0.12)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 dark:border-white/10 dark:bg-[rgba(0,0,0,0.85)] dark:text-white/70 dark:shadow-[0_12px_32px_rgba(0,0,0,0.28)] sm:hidden ${
            menuOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-1 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1">
            {links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`min-h-11 rounded-xl px-4 py-3 text-sm transition-colors duration-200 ${
                  isActive(item.href)
                    ? "bg-black/10 text-zinc-950 dark:bg-white/12 dark:text-white"
                    : "hover:bg-black/5 hover:text-zinc-950 dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
