import type { Metadata } from "next";
import { BiArrowBack, BiEnvelope, BiRightTopArrowCircle } from "react-icons/bi";
import Link from "next/link";
import ContactForm from "../components/shared/ContactForm";
import { brandName, fullName, siteUrl } from "../data/site";
import { siteConfig } from "@/lib/env";
import { profileQuery } from "@/lib/sanity.query";
import { sanityFetch } from "@/lib/sanity.client";
import type { ProfileType } from "@/types";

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
    <main className="studio-page">
      <Link href="/" className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm font-bold transition hover:text-[#3157d9]"><BiArrowBack /> Return home</Link>
      <section className="studio-page-heading">
        <div><p className="mb-5 text-sm font-bold text-[#3157d9]">Open channel</p><h1>Let&apos;s make<br />it useful.</h1></div>
        <div className="studio-rail">
          <p>Have a product idea, technical problem, or collaboration in mind? Send the shape of it.</p>
          {profile?.email ? <a href={`mailto:${profile.email}`} className="mt-7 inline-flex min-h-11 items-center gap-3 font-bold transition hover:text-[#3157d9]"><BiEnvelope /> {profile.email}<BiRightTopArrowCircle /></a> : null}
        </div>
      </section>
      <section className="grid gap-8 lg:grid-cols-[0.35fr_0.65fr] lg:items-start">
        <aside className="studio-rule-grid" style={{ gridTemplateColumns: "1fr" }}>
          <div className="studio-rule-cell p-5"><p className="text-xs font-bold text-[#f05a3c]">01 / Scope</p><p className="mt-3 text-sm leading-relaxed text-[var(--studio-muted)]">Share the problem, users, deadline, and what “done” means.</p></div>
          <div className="studio-rule-cell p-5"><p className="text-xs font-bold text-[#3157d9]">02 / Response</p><p className="mt-3 text-sm leading-relaxed text-[var(--studio-muted)]">Expect a clear next step rather than a generic sales reply.</p></div>
        </aside>
        <ContactForm />
      </section>
    </main>
  );
}