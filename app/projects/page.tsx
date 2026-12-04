import { Metadata } from "next";
import { projectsQuery } from "@/lib/sanity.query";
import type { ProjectType } from "@/types";
import { sanityFetch } from "@/lib/sanity.client";
import { brandName, siteUrl } from "../data/site";
import { siteConfig } from "@/lib/env";
import Link from "next/link";
import { BiArrowToRight, BiBriefcaseAlt2 } from "react-icons/bi";
import ProjectArchive from "../atlas/ProjectArchive";

export const metadata: Metadata = {
  title: `Projects | ${brandName}`,
  metadataBase: new URL(`${siteUrl}/projects`),
  description: `Explore projects built by ${brandName}.`,
  openGraph: { title: `Projects | ${brandName}`, url: `${siteUrl}/projects`, description: `Explore projects built by ${brandName}.`, images: siteConfig.projectsOgImage },
};

export default async function Project() {
  const projects: ProjectType[] = await sanityFetch({ query: projectsQuery, tags: ["project"] });

  return (
    <main className="atlas-page">
      <header className="atlas-page-lead">
        <div>
          <p className="atlas-kicker"><BiBriefcaseAlt2 aria-hidden="true" /> Selected archive</p>
          <h1 className="atlas-display">Built work,<br />not just plans.</h1>
        </div>
        <p className="atlas-page-summary">
          Products, interfaces, backend systems, and open experiments. Search the archive or narrow it by discipline.
        </p>
      </header>
      <ProjectArchive projects={projects} />
      <section className="atlas-outro">
        <div>
          <p className="atlas-kicker">Next build</p>
          <h2 className="atlas-display">Have a useful problem?</h2>
        </div>
        <Link href="/contact" className="atlas-button atlas-button--citron">Start a conversation <BiArrowToRight aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
