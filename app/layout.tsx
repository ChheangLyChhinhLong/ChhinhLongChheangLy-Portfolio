import "@/app/styles/globals.css";
import Script from "next/script";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { incognito } from "./assets/font/font";
import { gitlabmono } from "./assets/font/font";
import Header from "./components/global/Header";
import Footer from "./components/global/Footer";
import { Providers } from "./providers";
import { siteConfig } from "@/lib/env";
import BackgroundMesh from "./components/global/BackgroundMesh";
import { profileQuery } from "@/lib/sanity.query";
import { sanityFetch } from "@/lib/sanity.client";
import type { ProfileType } from "@/types";
import { getSocialLinks } from "@/lib/social-data";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--inter",
});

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
    name: siteConfig.fullName,
    url: siteConfig.siteUrl,
    jobTitle: "Developer",
    description: siteConfig.siteDescription,
    sameAs: resolvedSocialLinks.filter((link) => link.id !== "email").map((link) => link.url),
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${incognito.variable} ${inter.className} ${gitlabmono.variable} studio-body relative overflow-x-hidden pb-24 antialiased lg:pb-0`}
      >
        <Providers socialProfile={{ links: socialLinks, email }}>
          <BackgroundMesh />
          <Header />
          {children}
          <Footer />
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
