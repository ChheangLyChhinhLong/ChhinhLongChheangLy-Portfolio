import { profileQuery, projectsQuery } from "@/lib/sanity.query";
import type { ProfileType, ProjectType } from "@/types";
import Job from "./components/pages/Job";
import Social from "./components/shared/Social";
import { Slide } from "./animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import ContributionGraph from "./components/pages/GithubCalendarComponent";
import Link from "next/link";
import { BiArrowToRight, BiCodeAlt, BiMailSend } from "react-icons/bi";
import { brandName, fullName } from "./data/site";
import TechStack from "./components/home/TechStack";
import FeaturedProjects from "./components/home/FeaturedProjects";
import AboutPreview from "./components/home/AboutPreview";

export default async function Home() {
  const [profile, projects] = await Promise.all([
    sanityFetch<ProfileType>({ query: profileQuery, tags: ["profile"] }),
    sanityFetch<ProjectType[]>({ query: projectsQuery, tags: ["project"] }),
  ]);

  return (
    <main className="studio-page redesign-shell">
      <section className="redesign-hero" aria-labelledby="portfolio-heading">
        <div key={profile?._id} className="redesign-hero-copy">
          <Slide>
            <p className="redesign-kicker"><span className="status-dot" /> Independent developer · Cambodia</p>
            <h1 id="portfolio-heading" className="redesign-headline">{profile?.headline ?? "Ideas should work in the real world."}</h1>
            <p className="redesign-intro">
              {profile?.shortBio ?? `${fullName} is a full-stack developer crafting clear digital products, reliable systems, and a better web.`}
            </p>
          </Slide>
          <Slide delay={0.1}>
            <Social type="social" />
          </Slide>
          <Slide delay={0.14}>
            <div className="redesign-actions">
              <Link href="/projects" className="redesign-primary"><BiCodeAlt /> Explore projects <BiArrowToRight /></Link>
              <Link href="/contact" className="redesign-secondary"><BiMailSend /> Start a conversation</Link>
            </div>
          </Slide>
        </div>
        <Slide delay={0.12} className="redesign-orbit-wrap">
          <div className="redesign-orbit" aria-label="Portfolio index">
            <span className="orbit-ring" />
            <span className="orbit-sun" aria-hidden="true" />
            <span className="orbit-core">180°</span>
            <span className="orbit-track" aria-hidden="true">
              <span className="orbit-note orbit-note-top"><span>Design</span></span>
              <span className="orbit-note orbit-note-right"><span>Build</span></span>
              <span className="orbit-note orbit-note-bottom"><span>Ship</span></span>
              <span className="orbit-moon" />
            </span>
          </div>
          <div className="redesign-meta">
            <span>Current index</span>
            <strong>01 — 2026</strong>
          </div>
        </Slide>
      </section>

      <section className="redesign-ticker" aria-label="Core capabilities">
        <span>Product interfaces</span><i />
        <span>Full-stack systems</span><i />
        <span>Design engineering</span><i />
        <span>Technical direction</span>
      </section>

      <TechStack />
      <FeaturedProjects projects={projects} />
      <AboutPreview bio={profile?.shortBio} />
      <ContributionGraph />
      <Job />
      <p className="sr-only">{brandName} portfolio home page</p>
    </main>
  );
}
