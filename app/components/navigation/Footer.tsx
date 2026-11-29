"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BiArrowToTop, BiCodeAlt, BiLinkExternal } from "react-icons/bi";
import { brandName, fullName } from "@/app/data/site";
import SocialLinks from "../shared/SocialLinks";
import KHQRWidget from "../widgets/KHQRWidget";
import Logo from "./Logo";

const navigation = [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Projects", href: "/projects" }, { label: "Journal", href: "/blog" }, { label: "Photos", href: "/photos" }, { label: "Contact", href: "/contact" }];
const footerSocials = ["github", "linkedin", "telegram", "x"] as const;

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="relative mt-28 px-4 pb-5 md:px-8 lg:mt-36 lg:pb-8">
      <div className="mx-auto max-w-[1440px] border-t border-black/20 pt-8 dark:border-white/20">
        <div className="grid gap-10 border-b border-black/20 pb-10 dark:border-white/20 lg:grid-cols-[1.35fr_0.65fr]">
          <section>
            <Logo className="mb-8" />
            <div className="flex items-center gap-2 text-sm font-bold">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5538]" />
              Available for projects
            </div>
            <h2 className="mt-6 max-w-2xl font-incognito text-5xl font-bold leading-[0.88] tracking-[-0.06em] sm:text-7xl">
              Useful software, carefully made.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {fullName} is a developer building thoughtful web experiences, reliable systems, and open experiments.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="site-icon-motion inline-flex min-h-12 items-center gap-2 bg-[#171717] px-5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#ff5538] dark:bg-[#f1eee6] dark:text-[#171717] dark:hover:bg-[#ff5538]">
                Start a conversation <BiLinkExternal />
              </Link>
              <KHQRWidget compact />
            </div>
          </section>
          <div className="grid gap-8 border-t border-black/20 pt-7 dark:border-white/20 sm:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <section>
              <h3 className="text-xs font-bold text-[#ff5538]">Navigate</h3>
              <ul className="mt-4 space-y-3">
                {navigation.map((item) => (
                  <li key={item.href}><Link href={item.href} className="text-sm text-zinc-500 transition hover:text-[#ff5538] dark:text-zinc-400">{item.label}</Link></li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="text-xs font-bold text-[#ff5538]">Presence</h3>
              <SocialLinks variant="footer-minimal" platforms={[...footerSocials]} className="mt-3 flex-wrap" />
            </section>
            <section>
              <h3 className="text-xs font-bold text-[#ff5538]">Built with</h3>
              <ul className="mt-4 space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                <li className="flex items-center gap-2"><BiCodeAlt className="text-[#ff5538]" /> Next.js</li>
                <li>Tailwind CSS</li>
                <li>Vercel + Sanity</li>
              </ul>
            </section>
          </div>
        </div>
        <div className="flex flex-col gap-4 py-5 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year ?? ""} {fullName} · {brandName}</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="site-icon-motion inline-flex min-h-[44px] items-center gap-2 self-start font-bold transition hover:text-[#ff5538] sm:self-auto">
            Back to top <BiArrowToTop />
          </button>
        </div>
      </div>
    </footer>
  );
}