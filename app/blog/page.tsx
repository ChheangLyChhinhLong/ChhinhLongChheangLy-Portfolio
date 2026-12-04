import { Metadata } from "next";
import { brandName, siteUrl } from "../data/site";
import { siteConfig } from "@/lib/env";
import { getAllPublishedBlogPosts, getFeaturedBlogPosts } from "@/lib/blog-posts";
import Link from "next/link";
import { BiBookOpen, BiRss } from "react-icons/bi";
import JournalArchive, { JournalFeature } from "../atlas/JournalArchive";

export const metadata: Metadata = {
  title: `Journal | ${brandName}`,
  metadataBase: new URL(`${siteUrl}/blog`),
  description: `Notes, experiments, and stories from ${brandName}.`,
  openGraph: { title: `Journal | ${brandName}`, url: `${siteUrl}/blog`, description: `Notes, experiments, and stories from ${brandName}.`, images: siteConfig.blogOgImage },
};

export default async function Blog() {
  const [featuredPosts, posts] = await Promise.all([
    getFeaturedBlogPosts(),
    getAllPublishedBlogPosts(),
  ]);

  return (
    <main className="atlas-page">
      <header className="atlas-page-lead">
        <div>
          <p className="atlas-kicker"><BiBookOpen aria-hidden="true" /> Field notes</p>
          <h1 className="atlas-display">Ideas in<br />working form.</h1>
        </div>
        <div className="atlas-page-summary">
          <p>Notes on product craft, software systems, and the details that make interfaces easier to trust.</p>
          <Link href="/api/rss" className="atlas-arrow-link" target="_blank" rel="noopener noreferrer">
            Subscribe to RSS <BiRss aria-hidden="true" />
          </Link>
        </div>
      </header>
      <JournalFeature post={featuredPosts[0]} />
      <JournalArchive posts={posts} />
    </main>
  );
}
