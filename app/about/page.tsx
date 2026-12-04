import Image from "next/image";
import { Metadata } from "next";
import { PortableText } from "@portabletext/react";
import { BiEnvelope, BiLinkExternal, BiSolidDownload } from "react-icons/bi";
import { profileQuery, jobQuery } from "@/lib/sanity.query";
import type { JobType, ProfileType } from "@/types";
import { sanityFetch } from "@/lib/sanity.client";
import { brandName, fullName, siteUrl } from "../data/site";
import { siteConfig } from "@/lib/env";
import { Slide } from "../animation/Slide";
import { CustomPortableText } from "../components/shared/CustomPortableText";
import Heroes from "../components/pages/Heroes";
import Usage from "../components/pages/Usage";
import SocialLinks from "../components/shared/SocialLinks";
import AboutHero from "../components/about/AboutHero";
import ExperienceTimeline from "../components/about/ExperienceTimeline";
import SkillMatrix from "../components/about/SkillMatrix";
import Principles from "../components/about/Principles";
import AboutCta from "../components/about/AboutCta";
import RefLink from "../components/shared/RefLink";

export const metadata: Metadata = {
  title: `About | ${brandName}`,
  metadataBase: new URL(`${siteUrl}/about`),
  description: `Learn more about ${fullName}'s skills, experience and technical background`,
  openGraph: { title: `About | ${brandName}`, url: `${siteUrl}/about`, description: `Learn more about ${fullName}'s skills, experience and technical background`, images: siteConfig.siteOgImage },
};

export default async function About() {
  const profile: ProfileType = await sanityFetch({
    query: profileQuery,
    tags: ["profile"],
  });
  const profileImage = profile?.profileImage;
  const resumeUrl = profile?.resumeURL || siteConfig.resumeUrl;
  const resumeDownloadUrl = resumeUrl ? `${resumeUrl}${resumeUrl.includes("?") ? "&" : "?"}dl=${encodeURIComponent(profile?.fullName || fullName)}-resume.pdf` : "#";

  return (
    <main className="studio-page relative">
      <div key={profile?._id}>
        <section className="studio-page-heading">
          <div>
            <p className="mb-5 text-sm font-bold text-[#3157d9]">About / profile</p>
            <h1>Curious mind,<br />practical builder.</h1>
          </div>
          <div className="studio-rail">
            <p>I&apos;m {profile?.fullName ?? fullName}, based in {profile?.location ?? "Cambodia"}.</p>
          </div>
        </section>
        <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Slide>
            <div className="prose prose-zinc max-w-2xl text-lg leading-relaxed text-[var(--studio-muted)] dark:prose-invert">
                {profile?.fullBio ? (
                  <PortableText
                    value={profile?.fullBio}
                    components={CustomPortableText}
                  />
                ) : (
                  "Your bio information will show up here"
                )}
            </div>
          </Slide>
          <aside className="studio-rule-grid h-fit" style={{ gridTemplateColumns: "1fr" }}>
            <Slide delay={0.1}>
              <div className="studio-rule-cell p-4">
                {profileImage?.image ? (
                  <Image
                    className="mb-4 aspect-[4/5] h-auto w-full object-cover grayscale-[15%]"
                    src={profileImage.image}
                    width={400}
                    height={400}
                    quality={100}
                    alt={profileImage.alt ?? `${profile?.fullName ?? fullName}'s profile`}
                    placeholder="blur"
                    blurDataURL={profileImage.lqip}
                    priority
                  />
                ) : (
                  <div className="mb-4 aspect-square w-full rounded-[24px] bg-zinc-300 dark:bg-zinc-800" />
                )}

                <div className="flex flex-col gap-y-4 px-2 pb-2 text-center">
                  <div className="flex items-center gap-x-3">
                    <RefLink
                      href={resumeUrl || "#"}
                      className="ios-button-primary flex-1 rounded-2xl py-3 font-incognito text-base"
                    >
                      View Résumé <BiLinkExternal className="text-base" />
                    </RefLink>
                    <a
                      href={resumeDownloadUrl}
                      aria-disabled={!resumeUrl}
                      className="grid h-12 w-12 place-items-center rounded-2xl border border-black/[0.06] bg-black/[0.03] py-3 text-lg text-indigo-500 transition hover:bg-black/[0.08] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-indigo-300 dark:hover:bg-white/[0.12]"
                      title="Download Resume"
                    >
                      <BiSolidDownload
                        className="text-lg"
                        aria-label="Download Resume"
                      />
                    </a>
                  </div>

                  <a
                    href={`mailto:${profile?.email}`}
                    className="flex min-h-[44px] items-center justify-center gap-x-2 rounded-xl text-sm text-zinc-500 transition hover:text-indigo-500"
                  >
                    <BiEnvelope className="text-lg" />
                    {profile?.email ?? "Email address no available"}
                  </a>
                </div>
              </div>
            </Slide>
          </aside>
        </section>
        <Slide delay={0.12}>
          <section className="mt-20" aria-labelledby="social-links-heading">
            <p className="eyebrow mb-4">Find me online</p>
            <div className="mb-8 max-w-2xl">
              <h2
                id="social-links-heading"
                className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl"
              >
                Let&apos;s stay connected.
              </h2>
              <p className="mt-3 leading-relaxed text-zinc-500 dark:text-zinc-400">
                Follow the work, read the notes, or reach out through whichever
                platform feels most natural.
              </p>
            </div>
            <SocialLinks variant="grid-cards" />
          </section>
        </Slide>
        <Slide delay={0.14}>
          <Usage />
        </Slide>
        <Heroes />
      </div>
    </main>
  );
}
