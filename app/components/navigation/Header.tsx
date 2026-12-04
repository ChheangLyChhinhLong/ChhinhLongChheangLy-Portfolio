"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  BiBookOpen,
  BiCodeAlt,
  BiImages,
  BiMailSend,
  BiSearch,
  BiUser,
} from "react-icons/bi";
import Theme from "../global/Theme";
import MobileNav from "./MobileNav";
import CommandMenu from "./CommandMenu";
import Logo from "./Logo";

const links = [
  { title: "About", href: "/about", icon: BiUser },
  { title: "Projects", href: "/projects", icon: BiCodeAlt },
  { title: "Journal", href: "/blog", icon: BiBookOpen },
  { title: "Photos", href: "/photos", icon: BiImages },
];

export default function Header() {
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--studio-line)] bg-[var(--studio-paper)]/95 px-3 py-2 backdrop-blur-xl sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <Logo variant="code" compact showStatus />
          <nav className="hidden lg:block" aria-label="Primary navigation">
            <ul className="flex items-center">
              {links.map(({ title, href, icon: Icon }) => {
                const active = pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`site-icon-motion flex min-h-[44px] items-center gap-2 border-l border-black/10 px-5 text-sm font-bold transition dark:border-white/10 ${
                        active
                          ? "bg-[var(--studio-cobalt)] text-white"
                          : "text-[var(--studio-muted)] hover:bg-[var(--studio-mint)]/35 hover:text-[var(--studio-ink)]"
                      }`}
                    >
                      <Icon aria-hidden="true" />
                      {title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="site-icon-motion hidden h-11 items-center gap-2 border border-black/15 px-3 text-xs font-bold text-zinc-600 transition hover:bg-black hover:text-white dark:border-white/15 dark:text-zinc-300 dark:hover:bg-white dark:hover:text-black sm:flex"
              aria-label="Open command menu"
            >
              <BiSearch className="text-base" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="border-l border-current/20 pl-2 text-[10px]">⌘K</kbd>
            </button>
            <Link
              href="/contact"
              className="site-icon-motion hidden min-h-[44px] items-center gap-2 bg-[#ff5538] px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 lg:flex"
            >
              <BiMailSend aria-hidden="true" /> Contact
            </Link>
            <Theme />
            <MobileNav pathname={pathname} onCommand={() => setCommandOpen(true)} />
          </div>
        </div>
      </header>
      <CommandMenu open={commandOpen} onClose={() => setCommandOpen(false)} />
    </>
  );
}
