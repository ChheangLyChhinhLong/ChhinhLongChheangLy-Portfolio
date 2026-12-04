import { Metadata } from "next";
import { brandName, siteUrl } from "../data/site";
import { siteConfig } from "@/lib/env";
import { photosQuery } from "@/lib/sanity.query";
import { sanityFetch } from "@/lib/sanity.client";
import type { PhotoType } from "@/types";
import PhotoAtlas from "../atlas/PhotoAtlas";

export const metadata: Metadata = {
  title: `Photos | ${brandName}`,
  metadataBase: new URL(`${siteUrl}/photos`),
  description: `Explore photos taken by ${brandName}`,
  openGraph: {
    title: `Photos | ${brandName}`,
    url: `${siteUrl}/photos`,
    description: `Explore photos taken by ${brandName}`,
    images: siteConfig.photosOgImage,
  },
};

export default async function Photos() {
  const photos = await sanityFetch<PhotoType[]>({
    query: photosQuery,
    tags: ["photo"],
  });

  return (
    <main className="atlas-page">
      <header className="atlas-page-lead">
        <div>
          <p className="atlas-kicker">Photo index / Cambodia</p>
          <h1 className="atlas-display">People,<br />places &amp; work.</h1>
        </div>
        <p className="atlas-page-summary">
          An archive of academic milestones, workshops, technical activities, and project showcases.
        </p>
      </header>
      {photos.length ? (
        <PhotoAtlas photos={photos} />
      ) : (
        <div className="atlas-empty-state">
          <h2 className="atlas-display">The gallery is ready for its first frame.</h2>
          <p>Publish a photo in the Studio Photo Gallery to see it here.</p>
          <a className="atlas-button mt-5" href="/studio">Open Studio</a>
        </div>
      )}
    </main>
  );
}
