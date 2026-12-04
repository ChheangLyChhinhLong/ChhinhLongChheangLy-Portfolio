import Image from "next/image";
import Link from "next/link";
import { BiArrowToRight, BiBookOpen, BiBriefcaseAlt2 } from "react-icons/bi";
import { profileQuery, projectsQuery } from "@/lib/sanity.query";
import { sanityFetch } from "@/lib/sanity.client";
import type { BlogPostPreview, ProfileType, ProjectType } from "@/types";
import { getFeaturedBlogPosts } from "@/lib/blog-posts";
import { fullName } from "./data/site";
import { JournalFeature } from "./atlas/JournalArchive";
import AtlasSocials from "./atlas/Socials";

export default async function Home() {
  const [profile, projects, featuredPosts] = await Promise.all([
    sanityFetch<ProfileType>({ query: profileQuery, tags: ["profile"] }),
    sanityFetch<ProjectType[]>({ query: projectsQuery, tags: ["project"] }),
    getFeaturedBlogPosts(),
  ]);
  const selectedProjects = projects.slice(0, 3);
  const featuredNote = featuredPosts[0] as BlogPostPreview | undefined;

  return (
    <main className="atlas-home">
      <section className="atlas-home-hero" aria-labelledby="home-title">
        <div className="atlas-home-copy">
          <p className="atlas-kicker !text-[var(--atlas-citron)]">
            <span className="atlas-kicker-dot" />
            Independent developer · Cambodia
          </p>
          <h1 id="home-title" className="atlas-display">
            {profile?.headline || "Ideas should work in the real world."}
          </h1>
          <p>
            {profile?.shortBio ||
              `${fullName} builds thoughtful digital products, reliable systems, and interfaces that help people get somewhere.`}
          </p>
          <div className="atlas-home-actions">
            <Link href="/projects" className="atlas-button atlas-button--citron">
              Explore selected work <BiArrowToRight aria-hidden="true" />
            </Link>
            <Link href="/about" className="atlas-button border-white/35 text-white hover:border-white">
              About the maker
            </Link>
          </div>
          <div className="mt-7"><AtlasSocials /></div>
        </div>
        <svg className="atlas-map-art" viewBox="0 0 480 430" role="img" aria-labelledby="map-title map-description">
          <title id="map-title">A river crossing the Mekong region</title>
          <desc id="map-description">Topographic contour lines surround a winding river and a marked point in Cambodia.</desc>
          <path className="atlas-map-path" d="M56 96c74-71 171-47 214-24 57 30 88 4 139 13M37 145c80-67 155-74 221-34 74 44 98 21 161 17M21 199c88-65 160-80 238-41 61 31 109 40 170 14M35 258c86-50 150-75 227-43 64 26 104 70 156 44M66 316c66-42 124-62 198-43 65 17 95 59 142 49M114 362c61-31 99-42 153-28 41 11 67 34 107 29" />
          <path className="atlas-map-path" d="M93 49c46-29 115-41 172-26m-198 161c58-41 116-62 176-49m-136 194c47-21 92-31 139-22" />
          <path className="atlas-map-river" d="M248 18c-40 44-17 68-50 99s-66 26-55 71 60 43 54 84-48 61-19 94 78 22 96 53" />
          <circle className="atlas-map-point" cx="197" cy="188" r="8" />
          <text className="atlas-map-label" x="213" y="188">CAMBODIA</text>
          <text className="atlas-map-label" x="312" y="352">MEKONG / 11.56° N</text>
        </svg>
      </section>

      <div className="atlas-home-index atlas-mono">
        <span>Independent practice / <strong>2026</strong></span>
        <span>From first sketch to shipped system</span>
      </div>

      <section className="atlas-section" aria-labelledby="work-preview-title">
        <div className="atlas-section-heading">
          <div>
            <p className="atlas-kicker"><BiBriefcaseAlt2 aria-hidden="true" /> Selected work</p>
            <h2 id="work-preview-title" className="atlas-display">Made to matter.</h2>
          </div>
          <Link href="/projects" className="atlas-arrow-link">Browse all work <BiArrowToRight aria-hidden="true" /></Link>
        </div>
        {selectedProjects.length ? (
          <div>
            {selectedProjects.map((project, index) => (
              <article key={project._id} className="atlas-project-teaser">
                <Link href={`/projects/${project.slug}`} className="atlas-project-image" aria-label={`View ${project.name}`}>
                  {project.coverImage?.image ? (
                    <Image
                      src={project.coverImage.image}
                      alt={project.coverImage.alt || project.name}
                      fill
                      sizes="(max-width: 760px) 100vw, 42vw"
                      placeholder={project.coverImage.lqip ? "blur" : "empty"}
                      blurDataURL={project.coverImage.lqip || undefined}
                    />
                  ) : <span className="atlas-project-placeholder">{project.name}</span>}
                </Link>
                <div className="atlas-project-copy">
                  <p className="atlas-kicker">Case / {String(index + 1).padStart(2, "0")}</p>
                  <Link href={`/projects/${project.slug}`}><h3 className="atlas-display">{project.name}</h3></Link>
                  <p>{project.tagline}</p>
                  <Link href={`/projects/${project.slug}`} className="atlas-arrow-link">Open case study <BiArrowToRight aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="atlas-empty-state">Published projects will appear here.</p>
        )}
      </section>

      <section className="atlas-section atlas-section-rule pt-12" aria-labelledby="journal-preview-title">
        <div className="atlas-section-heading">
          <div>
            <p className="atlas-kicker"><BiBookOpen aria-hidden="true" /> Field notes</p>
            <h2 id="journal-preview-title" className="atlas-display">Thoughts in motion.</h2>
          </div>
          <Link href="/blog" className="atlas-arrow-link">Visit the journal <BiArrowToRight aria-hidden="true" /></Link>
        </div>
        <JournalFeature post={featuredNote} />
      </section>
    </main>
  );
}
