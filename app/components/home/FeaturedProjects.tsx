import Image from "next/image";
import Link from "next/link";
import { BiCodeAlt, BiLinkExternal, BiRightTopArrowCircle } from "react-icons/bi";
import type { ProjectType } from "@/types";

function stackFor(project: ProjectType) {
  const text = `${project.name} ${project.tagline}`.toLowerCase();
  return [text.includes("next") ? "Next.js" : "Web", text.includes("sanity") ? "Sanity" : "TypeScript", text.includes("mobile") ? "Mobile" : "Product UI"];
}

export default function FeaturedProjects({ projects }: { projects: ProjectType[] }) {
  if (!projects.length) return null;
  return (
    <section className="mt-28 border-t border-black/20 pt-8 dark:border-white/20" aria-labelledby="featured-work-heading">
      <div className="mb-8 flex items-end justify-between gap-4"><div><p className="mb-3 text-xs font-bold text-[#ff5538]">Selected work</p><h2 id="featured-work-heading" className="font-incognito text-4xl font-bold leading-none tracking-[-0.055em] sm:text-6xl">Things I&apos;ve shipped.</h2></div><Link href="/projects" className="hidden items-center gap-2 border-b border-current pb-1 text-sm font-bold transition hover:text-[#ff5538] sm:inline-flex">Full index <BiRightTopArrowCircle /></Link></div>
      <div className="project-depth-grid grid border-l border-t border-black/20 dark:border-white/20 lg:grid-cols-3">{projects.slice(0, 3).map((project, index) => <article key={project._id} className="project-depth-card group border-b border-r border-black/20 transition duration-300 dark:border-white/20">
        <Link href={`/projects/${project.slug}`} className="block">
          <div className="relative aspect-[16/10] overflow-hidden bg-zinc-200 dark:bg-zinc-900">{project.coverImage?.image ? <Image src={project.coverImage.image} alt={project.coverImage.alt ?? project.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover grayscale-[15%] transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0" /> : <div className="grid h-full place-items-center bg-[#dbe7ff] font-incognito text-7xl font-bold text-[#171717]">0{index + 1}</div>}<span className="absolute right-0 top-0 bg-[#ff5538] px-3 py-2 font-mono text-[10px] font-bold text-white">Work 0{index + 1}</span></div>
          <div className="p-5"><div className="flex flex-wrap gap-2">{stackFor(project).map((tag) => <span key={tag} className="border border-black/15 px-2 py-1 text-[10px] font-bold text-zinc-600 dark:border-white/15 dark:text-zinc-300">{tag}</span>)}</div><h3 className="mt-5 text-2xl font-bold tracking-[-0.045em]">{project.name}</h3><p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{project.tagline}</p></div>
        </Link>
        <div className="flex border-t border-black/15 dark:border-white/15"><Link href={`/projects/${project.slug}`} className="flex min-h-12 flex-1 items-center justify-between px-5 text-sm font-bold transition hover:bg-[#171717] hover:text-white dark:hover:bg-[#f1eee6] dark:hover:text-[#171717]">View case <BiRightTopArrowCircle /></Link>{project.projectUrl && <a href={project.projectUrl} target="_blank" rel="noreferrer" className="tap-target grid place-items-center border-l border-black/15 text-lg transition hover:bg-[#dbe7ff] dark:border-white/15 dark:hover:text-[#171717]" aria-label={`Open ${project.name} live demo`}><BiLinkExternal /></a>}{project.repository && <a href={project.repository} target="_blank" rel="noreferrer" className="tap-target grid place-items-center border-l border-black/15 text-lg transition hover:bg-[#dbe7ff] dark:border-white/15 dark:hover:text-[#171717]" aria-label={`Open ${project.name} source code`}><BiCodeAlt /></a>}</div>
      </article>)}</div>
    </section>
  );
}