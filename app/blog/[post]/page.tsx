import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toPlainText } from "@portabletext/react";
import { BiArrowBack, BiArrowToRight, BiCalendar, BiChat, BiTime } from "react-icons/bi";
import { singlePostQuery } from "@/lib/sanity.query";
import { sanityFetch } from "@/lib/sanity.client";
import { getAllPublishedBlogPosts } from "@/lib/blog-posts";
import type { PostType } from "@/types";
import { brandName, siteUrl } from "../../data/site";
import { siteConfig } from "@/lib/env";
import { formatDate } from "../../utils/date";
import AtlasPortableText from "../../atlas/AtlasPortableText";
import { AtlasComments, ReadingMeter, ShareNote } from "../../atlas/ArticleTools";
import KHQRSupport from "../../atlas/KHQRSupport";

type Props = { params: { post: string } };

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^-\w]+/g, "-")
    .replace(/--+/g, "-")
    .replace(/^-|-$/g, "");
}

function getArticleHeadings(body: unknown) {
  if (!Array.isArray(body)) return [];

  return body.flatMap((item: unknown) => {
    if (typeof item !== "object" || item === null) return [];
    const block = item as {
      _key?: unknown;
      _type?: unknown;
      style?: unknown;
      children?: unknown;
    };
    if (
      block._type !== "block" ||
      (block.style !== "h2" && block.style !== "h3") ||
      !Array.isArray(block.children)
    ) {
      return [];
    }

    const label = block.children
      .map((child: unknown) => {
        if (typeof child !== "object" || child === null || !("text" in child)) return "";
        return typeof child.text === "string" ? child.text : "";
      })
      .join("");
    if (!label) return [];
    return [{ id: slugify(label), key: typeof block._key === "string" ? block._key : label, label }];
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await sanityFetch<PostType | null>({
    query: singlePostQuery,
    tags: ["Post"],
    qParams: { slug: params.post },
  });
  if (!post) notFound();

  const image = post.coverImage?.image || siteConfig.blogOgImage;
  const canonical = post.canonicalLink || `${siteUrl}/blog/${post.slug}`;
  const authorName = post.author?.name || brandName;
  const twitterHandle =
    post.author?.twitterUrl?.split("twitter.com/")[1]?.replace(/\/$/, "") || "";

  return {
    title: post.title,
    description: post.description,
    publisher: authorName,
    keywords: post.tags,
    alternates: { canonical },
    openGraph: {
      images: image,
      url: `${siteUrl}/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      type: "article",
      siteName: brandName,
      authors: authorName,
      tags: post.tags,
      publishedTime: post.date || post._createdAt,
      modifiedTime: post._updatedAt || post._createdAt,
    },
    twitter: {
      title: post.title,
      description: post.description,
      images: image,
      ...(twitterHandle ? { creator: `@${twitterHandle}`, site: `@${twitterHandle}` } : {}),
      card: "summary_large_image",
    },
  };
}

export default async function Post({ params }: Props) {
  const [post, allPosts] = await Promise.all([
    sanityFetch<PostType | null>({
      query: singlePostQuery,
      tags: ["Post"],
      qParams: { slug: params.post },
    }),
    getAllPublishedBlogPosts(),
  ]);
  if (!post) notFound();

  const articleText = toPlainText(post.body || []);
  const readingMinutes = Math.max(1, Math.ceil(articleText.split(/\s+/).filter(Boolean).length / 185));
  const currentIndex = allPosts.findIndex((item) => item.slug === post.slug);
  const olderPost = currentIndex >= 0 ? allPosts[currentIndex + 1] : undefined;
  const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : undefined;
  const headings = getArticleHeadings(post.body);
  const date = post.date || post._createdAt;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.coverImage?.image || siteConfig.blogOgImage,
    datePublished: date,
    dateModified: post._updatedAt || date,
    author: { "@type": "Person", name: post.author?.name || brandName },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    keywords: post.tags || [],
  };

  return (
    <main className="atlas-page">
      <ReadingMeter />
      <Link href="/blog" className="atlas-back-link"><BiArrowBack aria-hidden="true" /> Back to field notes</Link>
      <article>
        <header className="atlas-article-head">
          <div className="atlas-article-meta">
            <time dateTime={date}><BiCalendar aria-hidden="true" />{formatDate(date)}</time>
            <span><BiTime aria-hidden="true" />{readingMinutes} min read</span>
            <a href="#comments"><BiChat aria-hidden="true" />Comments</a>
          </div>
          <h1 className="atlas-display">{post.title}</h1>
          <p className="atlas-article-description">{post.description}</p>
          <div className="atlas-article-author">
            {post.author?.photo?.image ? (
              <Image
                src={post.author.photo.image}
                alt={post.author.photo.alt || post.author.name || "Author"}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : <span className="atlas-author-mark">{(post.author?.name || brandName).slice(0, 1)}</span>}
            <div>
              <p className="font-bold">{post.author?.name || brandName}</p>
              <p className="atlas-mono text-[10px] text-[var(--atlas-muted)]">Written in Cambodia</p>
            </div>
            <ShareNote title={post.title} description={post.description} />
          </div>
          {post.coverImage?.image ? (
            <div className="atlas-article-cover">
              <Image
                src={post.coverImage.image}
                alt={post.coverImage.alt || post.title}
                fill
                priority
                sizes="(max-width: 760px) 100vw, 1000px"
                placeholder={post.coverImage.lqip ? "blur" : "empty"}
                blurDataURL={post.coverImage.lqip || undefined}
              />
            </div>
          ) : null}
        </header>

        <div className="atlas-article-layout">
          <div className="atlas-article-content">
            {post.body?.length ? (
              <AtlasPortableText value={post.body} />
            ) : (
              <p className="text-[var(--atlas-muted)]">This note has no body content yet.</p>
            )}
          </div>
          <aside className="atlas-article-aside">
            {headings.length ? (
              <nav className="atlas-toc" aria-label="On this page">
                <p className="atlas-kicker">On this page</p>
                <ul>
                  {headings.map((heading) => {
                    return (
                      <li key={heading.key}>
                        <a href={`#${heading.id}`}>{heading.label}</a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ) : null}
            {post.tags?.length ? (
              <div className="atlas-tag-section">
                <p className="atlas-kicker">Topics</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {post.tags.map((tag) => <span className="atlas-chip" key={tag}>{tag}</span>)}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </article>

      {(olderPost || newerPost) ? (
        <nav className="atlas-article-navigation" aria-label="More field notes">
          {olderPost ? (
            <Link href={`/blog/${olderPost.slug}`}>
              <span className="atlas-kicker">Older note</span>
              <strong>{olderPost.title}</strong>
            </Link>
          ) : <span />}
          {newerPost ? (
            <Link href={`/blog/${newerPost.slug}`} className="text-right">
              <span className="atlas-kicker">Newer note</span>
              <strong>{newerPost.title}</strong>
            </Link>
          ) : null}
        </nav>
      ) : null}

      <section id="comments" className="atlas-comments">
        <header>
          <div>
            <p className="atlas-kicker">Continue the conversation</p>
            <h2 className="atlas-display">Comments</h2>
          </div>
          <BiChat aria-hidden="true" />
        </header>
        <AtlasComments />
      </section>

      <section className="atlas-support">
        <div>
          <p className="atlas-kicker">If this was useful</p>
          <h2 className="atlas-display">Support the next experiment.</h2>
          <p>Contributions help fund more independent builds and field notes.</p>
        </div>
        <KHQRSupport />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Link href="/blog" className="atlas-arrow-link mt-10">All field notes <BiArrowToRight aria-hidden="true" /></Link>
    </main>
  );
}
