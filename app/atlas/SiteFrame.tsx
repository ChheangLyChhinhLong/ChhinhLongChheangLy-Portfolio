"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BiBookOpen,
  BiBriefcaseAlt2,
  BiChevronRight,
  BiCommand,
  BiEnvelope,
  BiHomeAlt2,
  BiImages,
  BiMoon,
  BiSearch,
  BiSun,
  BiUser,
  BiX,
} from "react-icons/bi";
import { brandName, fullName } from "@/app/data/site";
import { useSocialProfile } from "@/app/providers";
import AtlasSocials from "./Socials";

const navigation = [
  { title: "Overview", href: "/", icon: BiHomeAlt2 },
  { title: "Selected work", href: "/projects", icon: BiBriefcaseAlt2 },
  { title: "Field notes", href: "/blog", icon: BiBookOpen },
  { title: "Photo index", href: "/photos", icon: BiImages },
  { title: "About", href: "/about", icon: BiUser },
  { title: "Contact", href: "/contact", icon: BiEnvelope },
];

type Note = { _id: string; title: string; slug: string; description: string };

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <button
      type="button"
      className="atlas-theme-button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={
        mounted
          ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`
          : "Change color theme"
      }
    >
      {mounted && resolvedTheme === "dark" ? <BiSun aria-hidden="true" /> : <BiMoon aria-hidden="true" />}
      <span>{mounted && resolvedTheme === "dark" ? "Day mode" : "Night mode"}</span>
    </button>
  );
}

function CommandSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [loadError, setLoadError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setQuery("");
    setLoadError("");
    void fetch("/api/posts?start=0&limit=12", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Journal search is unavailable.");
        const data = (await response.json()) as { posts?: Note[] };
        setNotes(data.posts ?? []);
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setLoadError("Journal search is unavailable right now.");
      });

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const dialog = inputRef.current?.closest<HTMLElement>("[role=dialog]");
      if (!dialog) return;
      const focusable = dialog.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), input:not([disabled])",
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose, open]);

  const matches = query.trim().toLowerCase();
  const pages = useMemo(
    () =>
      navigation.filter((item) =>
        item.title.toLowerCase().includes(matches),
      ),
    [matches],
  );
  const matchingNotes = useMemo(
    () =>
      notes
        .filter((note) =>
          `${note.title} ${note.description}`.toLowerCase().includes(matches),
        )
        .slice(0, 5),
    [matches, notes],
  );

  if (!open) return null;

  return (
    <div
      className="atlas-dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="atlas-dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="atlas-command-title"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="atlas-kicker">Navigate the atlas</p>
            <h2 id="atlas-command-title" className="atlas-display mt-2 text-3xl">
              Where to?
            </h2>
          </div>
          <button
            type="button"
            className="atlas-button atlas-button--quiet !min-h-10 !w-10 !p-0"
            onClick={onClose}
            aria-label="Close search"
          >
            <BiX className="text-xl" />
          </button>
        </div>
        <label className="mt-6 flex items-center gap-3">
          <BiSearch className="shrink-0 text-xl text-[var(--atlas-river)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="atlas-control w-full"
            placeholder="Search pages and journal notes"
          />
        </label>
        {loadError ? (
          <p className="mt-4 text-sm text-[var(--atlas-coral)]" role="status">
            {loadError}
          </p>
        ) : null}
        <div className="mt-5 grid gap-1">
          {pages.map(({ title, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold hover:bg-[color-mix(in_srgb,var(--atlas-river)_8%,transparent)]"
            >
              <Icon className="text-lg text-[var(--atlas-river)]" />
              {title}
              <BiChevronRight className="ml-auto" />
            </Link>
          ))}
          {matchingNotes.map((note) => (
            <Link
              key={note._id}
              href={`/blog/${note.slug}`}
              onClick={onClose}
              className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm hover:bg-[color-mix(in_srgb,var(--atlas-river)_8%,transparent)]"
            >
              <BiBookOpen className="text-lg text-[var(--atlas-coral)]" />
              <span className="truncate">{note.title}</span>
              <span className="ml-auto atlas-mono text-[10px] text-[var(--atlas-muted)]">NOTE</span>
            </Link>
          ))}
          {matches && !pages.length && !matchingNotes.length && !loadError ? (
            <p className="px-3 py-6 text-center text-sm text-[var(--atlas-muted)]">
              No matching pages or notes.
            </p>
          ) : null}
        </div>
        <p className="mt-5 border-t border-[var(--atlas-line)] pt-3 atlas-mono text-[10px] text-[var(--atlas-muted)]">
          ESC to close · Ctrl K to open
        </p>
      </section>
    </div>
  );
}

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);
  const { email } = useSocialProfile();
  const closeCommand = () => setCommandOpen(false);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const activeTitle =
    navigation.find((item) =>
      item.href === "/"
        ? pathname === "/"
        : pathname.startsWith(item.href),
    )?.title ?? "Field notes";

  if (pathname.startsWith("/studio")) return <>{children}</>;

  return (
    <>
      <a
        href="#atlas-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[var(--atlas-citron)] focus:px-4 focus:py-3 focus:text-[#10373c]"
      >
        Skip to content
      </a>
      <aside className="atlas-sidebar" aria-label="Portfolio navigation">
        <Link href="/" className="atlas-rail-brand">
          <span className="atlas-monogram" aria-hidden="true">CL</span>
          <span>
            <span className="block text-sm font-extrabold">{brandName}</span>
            <span className="atlas-mono mt-1 block text-[9px] text-white/55">FIELD ATLAS / 01</span>
          </span>
        </Link>
        <p className="atlas-mono px-7 pt-7 text-[9px] uppercase tracking-[0.18em] text-white/40">
          Explore
        </p>
        <nav className="atlas-rail-nav" aria-label="Primary">
          {navigation.map(({ title, href, icon: Icon }) => {
            const active =
              href === "/" ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className="atlas-rail-link"
              >
                <Icon aria-hidden="true" />
                <span>{title}</span>
              </Link>
            );
          })}
        </nav>
        <div className="atlas-rail-meta">
          <div className="mb-3 flex items-center gap-2 text-[var(--atlas-citron)]">
            <span className="atlas-kicker-dot" />
            Available for thoughtful work
          </div>
          <p>{fullName}</p>
          <p className="mt-1 atlas-mono text-[10px]">Cambodia · UTC+7</p>
        </div>
      </aside>

      <header className="atlas-mobile-header">
        <Link href="/" className="atlas-mobile-brand">
          <span className="atlas-monogram" aria-hidden="true">CL</span>
          <span>{brandName}</span>
        </Link>
        <div className="atlas-mobile-header-actions">
          <button
            type="button"
            className="atlas-theme-button"
            onClick={() => setCommandOpen(true)}
            aria-label="Search the portfolio"
          >
            <BiSearch aria-hidden="true" />
          </button>
          <ThemeButton />
          <Link
            href="/contact"
            className="atlas-button atlas-button--citron !min-h-10 !px-3 !text-xs"
          >
            Say hello
          </Link>
        </div>
      </header>

      <div className="atlas-main">
        <div className="atlas-main-inner">
          <div className="atlas-topline">
            <div className="atlas-topline-path atlas-mono">
              <span>ATLAS</span>
              <BiChevronRight aria-hidden="true" />
              <span>{activeTitle}</span>
            </div>
            <div className="atlas-topline-actions">
              <ThemeButton />
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="atlas-theme-button"
                aria-label="Search pages and journal notes"
              >
                <BiCommand aria-hidden="true" />
                <span>Search the atlas</span>
                <kbd className="atlas-mono text-[10px] opacity-60">⌘K</kbd>
              </button>
            </div>
          </div>
          <div key={pathname} id="atlas-content" className="atlas-page-transition">
            {children}
          </div>
          <footer className="atlas-footer">
            <div>
              <p className="font-bold text-[var(--atlas-ink)]">
                {fullName} · {brandName}
              </p>
              <p className="mt-2">Independent software maker, based in Cambodia.</p>
              {email ? <a href={`mailto:${email}`} className="mt-2 inline-block hover:text-[var(--atlas-river)]">{email}</a> : null}
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <AtlasSocials />
              <a href="#atlas-content" className="atlas-mono text-[10px] hover:text-[var(--atlas-river)]">
                BACK TO START ↑
              </a>
            </div>
          </footer>
        </div>
      </div>

      <nav className="atlas-mobile-dock" aria-label="Mobile navigation">
        {navigation.slice(0, 5).map(({ title, href, icon: Icon }) => {
          const active =
            href === "/" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className="atlas-dock-link"
            >
              <Icon aria-hidden="true" />
              <span>{title === "Selected work" ? "Work" : title === "Field notes" ? "Notes" : title === "Photo index" ? "Photos" : title}</span>
            </Link>
          );
        })}
      </nav>
      <CommandSearch open={commandOpen} onClose={closeCommand} />
    </>
  );
}
