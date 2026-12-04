import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BiArrowToRight, BiBriefcaseAlt2, BiEnvelope, BiLinkExternal } from "react-icons/bi";
import { heroesQuery, jobQuery, profileQuery } from "@/lib/sanity.query";
import type { HeroeType, JobType, ProfileType } from "@/types";
import { sanityFetch } from "@/lib/sanity.client";
import { brandName, fullName, siteUrl } from "../data/site";
import { siteConfig } from "@/lib/env";
import AtlasPortableText from "../atlas/AtlasPortableText";
import AtlasSocials from "../atlas/Socials";

export const metadata: Metadata = {
  title: `About | ${brandName}`,
  metadataBase: new URL(`${siteUrl}/about`),
  description: `Learn more about ${fullName}'s skills, experience and technical background`,
  openGraph: { title: `About | ${brandName}`, url: `${siteUrl}/about`, description: `Learn more about ${fullName}'s skills, experience and technical background`, images: siteConfig.siteOgImage },
};

export default async function About() {
  const [profile, jobs, heroes] = await Promise.all([
    sanityFetch<ProfileType | null>({ query: profileQuery, tags: ["profile"] }),
    sanityFetch<JobType[]>({ query: jobQuery, tags: ["job"] }),
    sanityFetch<HeroeType[]>({ query: heroesQuery, tags: ["heroe"] }),
  ]);
  const profileImage = profile?.profileImage;
  const resumeUrl = profile?.resumeURL || siteConfig.resumeUrl;
  const resumeDownloadUrl = resumeUrl ? `${resumeUrl}${resumeUrl.includes("?") ? "&" : "?"}dl=${encodeURIComponent(profile?.fullName || fullName)}-resume.pdf` : "#";

  return (
    <main className="atlas-page">
      <header className="atlas-page-lead">
        <div>
          <p className="atlas-kicker">Profile / {profile?.location || "Cambodia"}</p>
          <h1 className="atlas-display">Curious mind,<br />practical builder.</h1>
        </div>
        <p className="atlas-page-summary">
          I&apos;m {profile?.fullName ?? fullName}. I work across product design and engineering, with a bias toward useful things that last.
        </p>
      </header>

      <section className="atlas-about-layout" aria-label="Profile and biography">
        <div className="atlas-article-body atlas-about-bio">
          {profile?.fullBio?.length ? (
            <AtlasPortableText value={profile.fullBio} />
          ) : (
            <p>Biography details will appear here once they are added to the Studio Profile.</p>
          )}
          {profile?.usage?.length ? (
            <section className="mt-12" aria-labelledby="working-style-title">
              <h2 id="working-style-title" className="atlas-display">How I work</h2>
              <AtlasPortableText value={profile.usage} />
            </section>
          ) : null}
        </div>
        <aside className="atlas-profile-card">
          {profileImage?.image ? (
            <div className="atlas-profile-image">
              <Image
                src={profileImage.image}
                alt={profileImage.alt || `${profile?.fullName || fullName}'s profile`}
                fill
                sizes="(max-width: 760px) 90vw, 340px"
                placeholder={profileImage.lqip ? "blur" : "empty"}
                blurDataURL={profileImage.lqip || undefined}
                priority
              />
            </div>
          ) : (
            <div className="atlas-profile-placeholder" aria-hidden="true">CL</div>
          )}
          <p className="atlas-kicker mt-5">Based in {profile?.location || "Cambodia"}</p>
          <h2 className="atlas-display mt-2 text-3xl">{profile?.fullName || fullName}</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {resumeUrl ? (
              <>
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="atlas-button atlas-button--citron">
                  View résumé <BiLinkExternal aria-hidden="true" />
                </a>
                <a href={resumeDownloadUrl} className="atlas-button atlas-button--quiet">Download</a>
              </>
            ) : <p className="text-sm text-[var(--atlas-muted)]">Résumé link can be added in Studio.</p>}
          </div>
          {profile?.email ? (
            <a href={`mailto:${profile.email}`} className="atlas-arrow-link mt-4">
              <BiEnvelope aria-hidden="true" /> {profile.email}
            </a>
          ) : null}
        </aside>
      </section>

      <section className="atlas-section mt-16 border-t border-[var(--atlas-line)] pt-10" aria-labelledby="experience-title">
        <div className="atlas-section-heading">
          <div>
            <p className="atlas-kicker"><BiBriefcaseAlt2 aria-hidden="true" /> Experience</p>
            <h2 id="experience-title" className="atlas-display">Where the work happens.</h2>
          </div>
        </div>
        {jobs.length ? (
          <div className="atlas-experience-list">
            {jobs.map((job) => (
              <article key={job._id} className="atlas-experience-row">
                <div className="atlas-mono text-xs text-[var(--atlas-muted)]">
                  <time>{job.startDate}</time> — <time>{job.endDate || "Present"}</time>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold">{job.jobTitle}</h3>
                  {job.url ? <a href={job.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-[var(--atlas-river)]">{job.name}<BiLinkExternal aria-hidden="true" /></a> : <p className="mt-1 text-sm text-[var(--atlas-muted)]">{job.name}</p>}
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--atlas-muted)]">{job.description}</p>
                </div>
              </article>
            ))}
          </div>
        ) : <p className="atlas-empty-state">Experience details will appear here when published.</p>}
      </section>

      <section className="atlas-section mt-16 border-t border-[var(--atlas-line)] pt-10" aria-labelledby="online-title">
        <p className="atlas-kicker">Elsewhere / conversations welcome</p>
        <div className="atlas-section-heading">
          <h2 id="online-title" className="atlas-display">Find me online.</h2>
          <Link href="/contact" className="atlas-arrow-link">Start a conversation <BiArrowToRight aria-hidden="true" /></Link>
        </div>
        <AtlasSocials variant="list" />
      </section>

      <section className="atlas-section mt-16 border-t border-[var(--atlas-line)] pt-10" aria-labelledby="influences-title">
        <p className="atlas-kicker">People and ideas I admire</p>
        <h2 id="influences-title" className="atlas-display mt-3 text-4xl">A few north stars.</h2>
        {heroes.length ? (
          <ul className="atlas-heroes-list">
            {heroes.map((hero) => (
              <li key={hero._id}>
                <a href={hero.url} target="_blank" rel="noopener noreferrer">
                  {hero.name}<BiLinkExternal aria-hidden="true" />
                </a>
                {hero.met ? <span>Met in person</span> : null}
              </li>
            ))}
          </ul>
        ) : <p className="atlas-empty-state">People worth learning from will be added here.</p>}
      </section>
    </main>
  );
}
