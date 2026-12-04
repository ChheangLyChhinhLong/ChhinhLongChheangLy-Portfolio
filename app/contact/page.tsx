import type { Metadata } from "next";
import { BiEnvelope, BiRightTopArrowCircle } from "react-icons/bi";
import { brandName, fullName, siteUrl } from "../data/site";
import { siteConfig } from "@/lib/env";
import { profileQuery } from "@/lib/sanity.query";
import { sanityFetch } from "@/lib/sanity.client";
import type { ProfileType } from "@/types";
import ContactComposer from "../atlas/ContactComposer";

export const metadata: Metadata = {
  title: `Contact | ${brandName}`,
  metadataBase: new URL(`${siteUrl}/contact`),
  description: `Start a conversation with ${fullName}.`,
  openGraph: { title: `Contact | ${brandName}`, url: `${siteUrl}/contact`, description: `Start a conversation with ${fullName}.`, images: siteConfig.siteOgImage },
};

export default async function ContactPage() {
  const profile = await sanityFetch<ProfileType | null>({
    query: profileQuery,
    tags: ["profile"],
  });

  return (
    <main className="atlas-page">
      <header className="atlas-page-lead">
        <div>
          <p className="atlas-kicker">Open channel / contact</p>
          <h1 className="atlas-display">Let&apos;s make<br />it useful.</h1>
        </div>
        <div className="atlas-page-summary">
          <p>Have a product idea, technical problem, or collaboration in mind? Send the shape of it.</p>
          {profile?.email ? (
            <a href={`mailto:${profile.email}`} className="atlas-arrow-link">
              <BiEnvelope aria-hidden="true" /> {profile.email}<BiRightTopArrowCircle aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </header>
      <section className="atlas-contact-layout">
        <aside className="atlas-contact-aside">
          <article>
            <p className="atlas-kicker">A useful first message</p>
            <p>Share the problem, who it affects, and what a good outcome looks like.</p>
          </article>
          <article>
            <p className="atlas-kicker">What happens next</p>
            <p>You&apos;ll get a clear response and a practical next step, not a generic sales reply.</p>
          </article>
        </aside>
        <ContactComposer />
      </section>
    </main>
  );
}