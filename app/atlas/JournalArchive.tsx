"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BiSearch, BiX } from "react-icons/bi";
import type { BlogPostPreview } from "@/types";
import { formatDate } from "@/app/utils/date";
import { siteConfig } from "@/lib/env";

export default function JournalArchive({
  posts,
}: {
  posts: BlogPostPreview[];
}) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All notes");
  const tags = useMemo(
    () => ["All notes", ...Array.from(new Set(posts.flatMap((post) => post.tags ?? []))).slice(0, 8)],
    [posts],
  );
  const matchingPosts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      const searchable =
        `${post.title} ${post.description} ${(post.tags ?? []).join(" ")}`.toLowerCase();
      const matchesTag = tag === "All notes" || post.tags?.includes(tag);
      return matchesTag && searchable.includes(needle);
    });
  }, [posts, query, tag]);

  return (
    <section aria-labelledby="archive-title">
      <div className="atlas-section-heading mt-16">
        <div>
          <p className="atlas-kicker">Browse by signal</p>
          <h2 id="archive-title" className="atlas-display mt-3">The archive</h2>
        </div>
        <span className="atlas-mono text-xs text-[var(--atlas-muted)]" aria-live="polite">
          {matchingPosts.length} / {posts.length} notes
        </span>
      </div>
      <label className="atlas-control mb-5 flex items-center gap-3">
        <BiSearch className="shrink-0 text-lg text-[var(--atlas-river)]" />
        <span className="sr-only">Search journal notes</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          placeholder="Search the journal"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear journal search"
            className="text-xl text-[var(--atlas-muted)]"
          >
            <BiX />
          </button>
        ) : null}
      </label>
      <div className="atlas-filter-row" role="group" aria-label="Filter notes by topic">
        {tags.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={tag === item}
            onClick={() => setTag(item)}
            className="atlas-filter-button"
          >
            {item}
          </button>
        ))}
      </div>

      {matchingPosts.length ? (
        <div aria-live="polite">
          {matchingPosts.map((post, index) => (
            <article key={post._id} className="atlas-journal-row">
              <div className="atlas-mono text-[10px] leading-relaxed text-[var(--atlas-muted)]">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <span className="mt-2 block">{post.readingTime} read</span>
              </div>
              <div className="min-w-0">
                <Link href={`/blog/${post.slug}`} className="group">
                  <h3 className="transition-colors group-hover:text-[var(--atlas-river)]">
                    {post.title}
                  </h3>
                  <p>{post.description}</p>
                </Link>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(post.tags ?? []).slice(0, 3).map((item) => (
                    <span key={item} className="atlas-chip">{item}</span>
                  ))}
                </div>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="atlas-mono self-center text-[10px] text-[var(--atlas-river)]"
                aria-label={`Open note ${index + 1}: ${post.title}`}
              >
                OPEN ↗
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="border-y border-[var(--atlas-line)] py-12 text-center">
          <p className="atlas-display text-3xl">No notes on that route.</p>
          <p className="mt-2 text-sm text-[var(--atlas-muted)]">Change the query or topic and try again.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTag("All notes");
            }}
            className="atlas-button mt-5"
          >
            Reset archive
          </button>
        </div>
      )}
    </section>
  );
}

export function JournalFeature({ post }: { post?: BlogPostPreview }) {
  if (!post) {
    return (
      <section className="atlas-journal-feature">
        <div>
          <p className="atlas-kicker !text-[var(--atlas-citron)]">Field note / latest</p>
          <h2 className="atlas-display">Small ideas, made useful.</h2>
          <p>New writing will appear here as it is published.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="atlas-journal-feature">
      <div>
        <p className="atlas-kicker !text-[var(--atlas-citron)]">
          Field note / {post.tags?.[0] ?? "latest"}
        </p>
        <Link href={`/blog/${post.slug}`}>
          <h2 className="atlas-display transition-opacity hover:opacity-80">{post.title}</h2>
        </Link>
        <p>{post.description}</p>
        <Link href={`/blog/${post.slug}`} className="atlas-button mt-6">
          Read the note
        </Link>
      </div>
      {post.mainImage?.image ? (
        <Link href={`/blog/${post.slug}`} className="relative block aspect-[4/3] overflow-hidden">
          <Image
            src={post.mainImage.image}
            alt={post.mainImage.alt || post.title}
            fill
            sizes="(max-width: 760px) 100vw, 36vw"
            className="object-cover"
            placeholder={post.mainImage.lqip ? "blur" : "empty"}
            blurDataURL={post.mainImage.lqip || undefined}
          />
        </Link>
      ) : null}
    </section>
  );
}
