import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { singleProjectQuery } from "@/lib/sanity.query";
import type { ProjectType } from "@/types";
import { sanityFetch } from "@/lib/sanity.client";
import { BiArrowBack, BiLinkExternal, BiLogoGithub } from "react-icons/bi";
import { brandName, siteUrl } from "../../data/site";
import AtlasPortableText from "../../atlas/AtlasPortableText";

type Props = {
  params: {
    project: string;
  };
};

// Dynamic metadata for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = params.project;
  const project = await sanityFetch<ProjectType | null>({
    query: singleProjectQuery,
    tags: ["project"],
    qParams: { slug },
  });
  if (!project) notFound();

  return {
    title: `${project.name} | ${brandName}`,
    metadataBase: new URL(`${siteUrl}/projects/${project.slug}`),
    description: project.tagline,
    openGraph: {
      ...(project.coverImage?.image ? { images: project.coverImage.image } : {}),
      url: `${siteUrl}/projects/${project.slug}`,
      title: project.name,
      description: project.tagline,
      siteName: brandName,
    },
  };
}

export default async function Project({ params }: Props) {
  const slug = params.project;
  const project = await sanityFetch<ProjectType | null>({
    query: singleProjectQuery,
    tags: ["project"],
    qParams: { slug },
  });
  if (!project) notFound();

  return (
    <main className="atlas-page">
      <Link href="/projects" className="atlas-back-link"><BiArrowBack aria-hidden="true" /> Back to selected work</Link>
      <header className={`atlas-project-detail-head${project.coverImage?.image ? "" : " atlas-project-detail-head--text-only"}`}>
        <div>
          <p className="atlas-kicker">Case study / {brandName}</p>
          <h1 className="atlas-display">{project.name}</h1>
          <p className="atlas-project-tagline">{project.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.projectUrl ? (
              <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="atlas-button atlas-button--citron">
                Open live project <BiLinkExternal aria-hidden="true" />
              </a>
            ) : null}
            {project.repository ? (
              <a href={project.repository} target="_blank" rel="noopener noreferrer" className="atlas-button atlas-button--quiet">
                Source code <BiLogoGithub aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
        {project.coverImage?.image ? (
          <div className="atlas-project-detail-image">
            <Image
              src={project.coverImage.image}
              alt={project.coverImage.alt || project.name}
              fill
              sizes="(max-width: 760px) 100vw, 55vw"
              priority
              placeholder={project.coverImage.lqip ? "blur" : "empty"}
              blurDataURL={project.coverImage.lqip || undefined}
            />
          </div>
        ) : null}
      </header>
      {project.description?.length ? (
        <article className="atlas-project-prose">
          <AtlasPortableText value={project.description} />
        </article>
      ) : null}
      <footer className="atlas-outro">
        <h2 className="atlas-display">Have a problem worth solving?</h2>
        <Link href="/contact" className="atlas-button atlas-button--citron">Let&apos;s talk</Link>
      </footer>
    </main>
  );
}
