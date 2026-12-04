import { Metadata } from "next";
import { projectsQuery } from "@/lib/sanity.query";
import type { ProjectType } from "@/types";
import { Slide } from "../animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import { brandName, siteUrl } from "../data/site";
import { siteConfig } from "@/lib/env";
import ProjectExplorer from "../components/projects/ProjectExplorer";
import Link from "next/link";
import { BiArrowToRight, BiMailSend } from "react-icons/bi";

export const metadata: Metadata = {
  title: `Projects | ${brandName}`,
  metadataBase: new URL(`${siteUrl}/projects`),
  description: `Explore projects built by ${brandName}.`,
  openGraph: { title: `Projects | ${brandName}`, url: `${siteUrl}/projects`, description: `Explore projects built by ${brandName}.`, images: siteConfig.projectsOgImage },
};

export default async function Project() {
  const projects: ProjectType[] = await sanityFetch({ query: projectsQuery, tags: ["project"] });

  return (
    <main className="studio-page">
      <section className="studio-page-heading">
        <div><p className="mb-5 text-sm font-bold text-[#3157d9]">Selected archive / 2026</p><h1>Built work,<br />not just plans.</h1></div>
        <div className="studio-rail"><p className="text-sm leading-relaxed">Products, interfaces, backend systems, and open experiments. Filter the archive by discipline or search by technology.</p></div>
      </section>
      <Slide delay={0.1}>
        {projects.length > 0 ? <ProjectExplorer projects={projects} /> : <div className="studio-rule-cell p-10 text-center text-zinc-500">No projects are published yet.</div>}
      </Slide>
      <section className="mt-24 grid border-y border-[var(--studio-line)] py-8 md:grid-cols-[1fr_auto] md:items-center"><div><p className="mb-3 text-sm font-bold text-[#f05a3c]">Next build</p><h2 className="font-incognito text-4xl font-bold tracking-[-0.055em] sm:text-6xl">Have a useful problem?</h2></div><Link href="/contact" className="studio-button primary mt-6 md:mt-0"><BiMailSend /> Start a conversation <BiArrowToRight /></Link></section>
    </main>
  );
}
