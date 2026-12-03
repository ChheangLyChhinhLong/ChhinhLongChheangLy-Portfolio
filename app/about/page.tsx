import { Metadata } from "next";
import { PortableText } from "@portabletext/react";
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

export const metadata: Metadata = {
  title: `About | ${brandName}`,
  metadataBase: new URL(`${siteUrl}/about`),
  description: `Learn more about ${fullName}'s skills, experience and technical background`,
  openGraph: { title: `About | ${brandName}`, url: `${siteUrl}/about`, description: `Learn more about ${fullName}'s skills, experience and technical background`, images: siteConfig.siteOgImage },
};

export default async function About() {
<<<<<<< HEAD
  const profile: ProfileType | null = await sanityFetch({
    query: profileQuery,
    tags: ["profile"],
  });
=======
  const [profile, jobs] = await Promise.all([
    sanityFetch<ProfileType>({ query: profileQuery, tags: ["profile"] }),
    sanityFetch<JobType[]>({ query: jobQuery, tags: ["job"] }),
  ]);
>>>>>>> 6b35ca4383b633f1bbc4808048fe3324219e5626
  const resumeUrl = profile?.resumeURL || siteConfig.resumeUrl;
  const resumeDownloadUrl = resumeUrl ? `${resumeUrl}${resumeUrl.includes("?") ? "&" : "?"}dl=${encodeURIComponent(profile?.fullName || fullName)}-resume.pdf` : "#";

  return (
    <main className="page-shell relative">
<<<<<<< HEAD
      <div key={profile?._id}>
        <section className="relative grid grid-cols-1 gap-8 lg:grid-cols-custom lg:gap-12">
          <div className="order-2 lg:order-none">
            <Slide>
              <p className="eyebrow mb-5">A little context</p>
              <h1 className="mb-8 basis-1/2 font-incognito text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl">
                I&apos;m {profile?.fullName ?? fullName}. I live in {profile?.location ?? "the cloud"}, where I build the future.
              </h1>

              <div className="prose prose-zinc max-w-2xl leading-relaxed dark:prose-invert">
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
          </div>

          <aside className="order-none flex flex-col gap-y-8 lg:order-1 lg:justify-self-center">
            <Slide delay={0.1}>
              <div className="glass sticky top-8 rounded-[32px] p-4">
                {profile?.profileImage?.image ? (
                  <Image
                    className="mb-4 aspect-square h-auto w-full rounded-[24px] bg-top object-cover"
                    src={profile.profileImage.image}
                    width={400}
                    height={400}
                    quality={100}
                    alt={profile.profileImage.alt || `${profile.fullName || fullName}'s profile`}
                    placeholder="blur"
                    blurDataURL={profile.profileImage.lqip || undefined}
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
=======
      <AboutHero profile={profile} resumeUrl={resumeUrl} resumeDownloadUrl={resumeDownloadUrl} />
      <ExperienceTimeline jobs={jobs} />
      <SkillMatrix />
      <Principles />
      <Slide delay={0.08}><section className="mt-24 max-w-3xl" aria-labelledby="story-heading"><p className="eyebrow mb-3">The longer version</p><h2 id="story-heading" className="mb-7 font-incognito text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">A work in progress, by design.</h2><div className="prose prose-zinc max-w-2xl leading-relaxed dark:prose-invert">{profile?.fullBio ? <PortableText value={profile.fullBio} components={CustomPortableText} /> : <p>Every project is another opportunity to learn, simplify, and build something that earns its place in someone&apos;s day.</p>}</div></section></Slide>
      <Slide delay={0.1}><section className="mt-24" aria-labelledby="social-links-heading"><p className="eyebrow mb-4">Find me online</p><div className="mb-8 max-w-2xl"><h2 id="social-links-heading" className="font-incognito text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Let&apos;s stay connected.</h2><p className="mt-3 leading-relaxed text-zinc-500 dark:text-zinc-400">Follow the work, read the notes, or reach out through whichever platform feels most natural.</p></div><SocialLinks variant="grid-cards" /></section></Slide>
      <Slide delay={0.12}><section className="mt-24"><Usage /></section></Slide>
      <Heroes />
      <AboutCta />
>>>>>>> 6b35ca4383b633f1bbc4808048fe3324219e5626
    </main>
  );
}
