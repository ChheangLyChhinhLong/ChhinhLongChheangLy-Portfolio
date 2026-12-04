"use client";

import { BiSearch, BiX } from "react-icons/bi";
import { projectCategories, type ProjectCategory } from "./project-utils";

type ProjectFilterProps = { query: string; category: ProjectCategory; onQueryChange: (value: string) => void; onCategoryChange: (value: ProjectCategory) => void };

export default function ProjectFilter({ query, category, onQueryChange, onCategoryChange }: ProjectFilterProps) {
  return <div className="mb-8 space-y-4"><div className="studio-control flex items-center gap-3 px-4"><BiSearch className="shrink-0 text-xl text-[#3157d9]" /><input value={query} onChange={(event) => onQueryChange(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--studio-muted)]" placeholder="Search projects, tools, or technologies..." aria-label="Search projects" />{query && <button type="button" onClick={() => onQueryChange("")} className="tap-target grid place-items-center text-[var(--studio-muted)]" aria-label="Clear project search"><BiX className="text-xl" /></button>}</div><div className="flex gap-2 overflow-x-auto pb-2 touch-scroll" role="tablist" aria-label="Filter projects by category">{projectCategories.map((item) => <button key={item} type="button" role="tab" aria-selected={category === item} onClick={() => onCategoryChange(item)} className={`min-h-[44px] shrink-0 px-4 text-sm font-bold transition active:translate-y-px ${category === item ? "bg-[var(--studio-ink)] text-[var(--studio-paper)]" : "border border-[var(--studio-line)] text-[var(--studio-muted)] hover:border-[var(--studio-cobalt)] hover:text-[var(--studio-cobalt)]"}`}>{item}</button>)}</div></div>;
}