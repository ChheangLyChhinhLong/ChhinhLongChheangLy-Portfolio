import { Metadata } from "next";
import Social from "../components/shared/Social";
import PageHeading from "@/app/components/shared/PageHeading";
import { brandName, siteUrl } from "../data/site";
import { siteConfig } from "@/lib/env";
import FeaturedPosts from "@/app/components/pages/FeaturedPosts";
import { getAllPublishedBlogPosts, getFeaturedBlogPosts } from "@/lib/blog-posts";
import JournalExplorer from "../components/blog/JournalExplorer";
import Link from "next/link";
import { BiRss } from "react-icons/bi";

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
    <main className="studio-page">
      <section className="studio-page-heading">
        <div><p className="mb-5 text-sm font-bold text-[#3157d9]">Journal / field notes</p><h1>Ideas in<br />working form.</h1></div>
        <div className="studio-rail"><p className="mb-5">Notes on product craft, software systems, and the details that make interfaces easier to trust.</p><div className="flex flex-wrap items-center gap-3"><Social type="publication" /><Link href="/api/rss" className="studio-button" target="_blank" rel="noreferrer"><BiRss /> RSS feed</Link></div></div>
      </section>
      <FeaturedPosts posts={featuredPosts} />
      <JournalExplorer posts={posts} />
    </main>
  );
}
