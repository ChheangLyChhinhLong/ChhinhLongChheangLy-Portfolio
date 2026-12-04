"use client";

import Giscus from "@giscus/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { BiCheck, BiShareAlt } from "react-icons/bi";
import { siteConfig } from "@/lib/env";

export function ReadingMeter() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const distance =
          document.documentElement.scrollHeight - window.innerHeight;
        setProgress(distance > 0 ? Math.min(100, Math.max(0, (window.scrollY / distance) * 100)) : 0);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-1 bg-[var(--atlas-line)]"
      role="progressbar"
      aria-label="Article reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
    >
      <span className="block h-full bg-[var(--atlas-coral)] transition-[width] duration-100" style={{ width: `${progress}%` }} />
    </div>
  );
}

export function ShareNote({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text: description, url });
        setMessage("Share sheet opened.");
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setMessage("Link copied.");
        window.setTimeout(() => setCopied(false), 1600);
      }
    } catch (error) {
      setMessage(
        error instanceof Error && error.name === "AbortError"
          ? "Share cancelled."
          : "Could not share this note.",
      );
    }
  }

  return (
    <div>
      <button type="button" className="atlas-button atlas-button--quiet !min-h-10 !px-3 !text-xs" onClick={share}>
        {copied ? <BiCheck /> : <BiShareAlt />}
        {copied ? "Copied" : "Share note"}
      </button>
      {message ? <span className="sr-only" role="status">{message}</span> : null}
    </div>
  );
}

export function AtlasComments() {
  const { resolvedTheme } = useTheme();
  if (!siteConfig.giscusRepositoryId || !siteConfig.giscusCategoryId) {
    return (
      <p className="border-y border-[var(--atlas-line)] py-5 text-sm text-[var(--atlas-muted)]">
        Comments are not configured for this site.
      </p>
    );
  }
  return (
    <div className="mt-6 min-h-32">
      <Giscus
        id="atlas-comments"
        repo={siteConfig.giscusRepo as `${string}/${string}`}
        repoId={siteConfig.giscusRepositoryId}
        category={siteConfig.giscusCategory}
        categoryId={siteConfig.giscusCategoryId}
        mapping="title"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="bottom"
        theme={resolvedTheme === "light" ? "light" : "transparent_dark"}
        lang="en"
        loading="lazy"
      />
    </div>
  );
}
