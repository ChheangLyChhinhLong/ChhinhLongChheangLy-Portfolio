import "@/app/styles/atlas.css";
import Script from "next/script";
import type { Metadata } from "next";
import { incognito } from "./assets/font/font";
import { gitlabmono } from "./assets/font/font";
import { Providers } from "./providers";
import { siteConfig } from "@/lib/env";
import { profileQuery } from "@/lib/sanity.query";
import { sanityFetch } from "@/lib/sanity.client";
import type { ProfileType } from "@/types";
import { getSocialLinks } from "@/lib/social-data";
import SiteFrame from "./atlas/SiteFrame";

const options = {
  title: siteConfig.siteTitle,
  description: siteConfig.siteDescription,
  url: siteConfig.siteUrl,
  ogImage: siteConfig.siteOgImage,
};

export const metadata: Metadata = {
  title: options.title,
  metadataBase: new URL(options.url),
  description: options.description,
  applicationName: siteConfig.siteName,
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  openGraph: {
    title: options.title,
    url: options.url,
    siteName: siteConfig.siteName,
    locale: "en-US",
    type: "website",
    description: options.description,
    images: options.ogImage,
  },
  alternates: {
    canonical: options.url,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.siteTitle,
    description: siteConfig.siteDescription,
    images: [siteConfig.siteOgImage],
  },
  other: {
    ...(siteConfig.googleSiteVerification ? { "google-site-verification": siteConfig.googleSiteVerification } : {}),
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await sanityFetch<ProfileType | null>({
    query: profileQuery,
    tags: ["profile"],
  });
  const socialLinks = profile?.socialLinks ?? [];
  const email = profile?.email ?? "";
  const resolvedSocialLinks = getSocialLinks(socialLinks, email);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    ...(profile?.fullName ? { name: profile.fullName } : {}),
    url: siteConfig.siteUrl,
    ...(profile?.headline ? { jobTitle: profile.headline } : {}),
    ...(profile?.shortBio ? { description: profile.shortBio } : {}),
    sameAs: resolvedSocialLinks.filter((link) => link.id !== "email").map((link) => link.url),
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${incognito.variable} ${gitlabmono.variable} atlas-body`}
      >
        <Providers
          socialProfile={{
            links: socialLinks,
            email,
            fullName: profile?.fullName,
            location: profile?.location,
          }}
        >
          <SiteFrame>{children}</SiteFrame>
        </Providers>
        <Script
          defer
          src={siteConfig.umamiScriptUrl}
          data-website-id={siteConfig.umamiWebsiteId}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
