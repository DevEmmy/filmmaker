"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clapperboard,
  Compass,
  Handshake,
  Home,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import { useTheme } from "./ThemeShell";

const nav = [
  { href: "/", label: "Discover" },
  { href: "/results", label: "Matches" },
  { href: "/swipe", label: "Swipe" },
];

const sidebar = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/results", icon: Layers, label: "Results" },
  { href: "/swipe", icon: Handshake, label: "Swipe" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  return (
    <div className="flex min-h-full flex-col text-text">
      <header className="sticky top-0 z-40 border-b border-border bg-surface/90 px-4 py-3 backdrop-blur-md md:px-8">
        <div className="mx-auto flex max-w-[1400px] items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold tracking-tight"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent text-accent-contrast shadow-sm">
              <Clapperboard className="h-4 w-4" aria-hidden />
            </span>
            <span className="hidden sm:inline">Filmmaker</span>
          </Link>
          <nav className="ml-2 hidden flex-1 items-center gap-1 md:flex">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-accent text-accent-contrast shadow-sm"
                      : "text-text-muted hover:bg-surface-muted hover:text-text"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-border bg-surface-muted text-text-muted hover:text-text sm:flex"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
            <span className="hidden items-center gap-1 rounded-full border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-text-muted lg:flex">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              AI match
            </span>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="glass-panel sticky top-[57px] hidden h-[calc(100vh-57px)] w-[72px] flex-col items-center gap-3 py-6 md:flex">
          {sidebar.map(({ href, icon: Icon, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                title={label}
                className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition ${
                  active
                    ? "border-accent bg-accent text-accent-contrast"
                    : "border-transparent text-text-muted hover:bg-surface-muted hover:text-text"
                }`}
              >
                <Icon className="h-5 w-5" />
              </Link>
            );
          })}
          <div className="flex-1" />
          <button
            type="button"
            onClick={toggle}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border text-text-muted hover:text-text"
            aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
        </aside>

        <main className="relative flex-1 px-4 py-6 md:px-8 md:py-8">
          <div className="mx-auto max-w-[1400px]">{children}</div>
        </main>
      </div>

      <nav className="glass-panel fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full px-2 py-2 md:hidden">
        <Link
          href="/"
          className={`flex h-11 w-11 items-center justify-center rounded-full ${
            pathname === "/" ? "bg-accent text-accent-contrast" : ""
          }`}
        >
          <Compass className="h-5 w-5" />
        </Link>
        <Link
          href="/results"
          className={`flex h-11 w-11 items-center justify-center rounded-full ${
            pathname.startsWith("/results")
              ? "bg-accent text-accent-contrast"
              : ""
          }`}
        >
          <Layers className="h-5 w-5" />
        </Link>
        <Link
          href="/swipe"
          className={`flex h-11 w-11 items-center justify-center rounded-full ${
            pathname.startsWith("/swipe") ? "bg-accent text-accent-contrast" : ""
          }`}
        >
          <Handshake className="h-5 w-5" />
        </Link>
      </nav>
    </div>
  );
}
