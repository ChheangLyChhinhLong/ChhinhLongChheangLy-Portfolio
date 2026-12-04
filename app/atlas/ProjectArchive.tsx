"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BiArrowToRight, BiLinkExternal, BiSearch, BiX } from "react-icons/bi";
import type { ProjectType } from "@/types";

export default function ProjectArchive({
  projects,
}: {
  projects: ProjectType[];
}) {
  const [query, setQuery] = useState("");
  const visibleProjects = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) =>
      `${project.name} ${project.tagline}`.toLowerCase().includes(needle),
    );
  }, [projects, query]);
  const filtersActive = query.length > 0;

  return (
    <section aria-label="Project archive">
      <div className="atlas-work-tools">
        <label className="atlas-control flex items-center gap-3">
          <BiSearch className="shrink-0 text-lg text-[var(--atlas-river)]" />
          <span className="sr-only">Search projects</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            placeholder="Search a project, tool, or idea"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear project search"
              className="text-xl text-[var(--atlas-muted)]"
            >
              <BiX />
            </button>
          ) : null}
        </label>
        <p className="flex items-center justify-start text-xs text-[var(--atlas-muted)] sm:justify-end">
          <span aria-live="polite">
            {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
          </span>
        </p>
      </div>

      {visibleProjects.length ? (
        <div aria-live="polite">
          {visibleProjects.map((project, index) => (
            <article key={project._id} className="atlas-work-row">
              <span className="atlas-work-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <Link
                  href={`/projects/${project.slug}`}
                  className="atlas-work-title"
                >
                  {project.name}
                </Link>
                <p className="atlas-work-summary">{project.tagline}</p>
              </div>
              <Link
                href={`/projects/${project.slug}`}
                className="atlas-button atlas-button--quiet !min-h-10 !px-3 !text-xs"
                aria-label={`Read the ${project.name} case study`}
              >
                Read case <BiArrowToRight />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="border-y border-[var(--atlas-line)] py-14 text-center">
          <p className="atlas-display text-3xl">
            {filtersActive ? "No matching work." : "No published projects."}
          </p>
          <p className="mt-2 text-sm text-[var(--atlas-muted)]">
            {filtersActive
              ? "Try a different search phrase."
              : "Published projects will appear here."}
          </p>
          {filtersActive ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="atlas-button mt-5"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      )}
    </section>
  );
}
