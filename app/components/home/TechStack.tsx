import { BiCodeAlt, BiData, BiServer, BiWrench } from "react-icons/bi";

const groups = [
  { label: "Frontend", icon: BiCodeAlt, tools: "Next.js · React · TypeScript · Tailwind" },
  { label: "Backend", icon: BiServer, tools: "Node.js · APIs · Sanity · Python" },
  { label: "Data", icon: BiData, tools: "PostgreSQL · GROQ · Structured content" },
  { label: "Craft", icon: BiWrench, tools: "Git · Vercel · Motion · Accessibility" },
];

export default function TechStack() {
  return (
    <section className="mt-28 border-t border-black/20 pt-8 dark:border-white/20" aria-labelledby="stack-heading">
      <div className="mb-8 flex items-end justify-between gap-4"><div><p className="mb-3 text-xs font-bold text-[#ff5538]">The toolkit</p><h2 id="stack-heading" className="font-incognito text-4xl font-bold leading-none tracking-[-0.055em] sm:text-6xl">Tools for the work.</h2></div><span className="hidden font-mono text-xs text-zinc-500 sm:block">Always learning →</span></div>
      <div className="grid border-l border-t border-black/20 dark:border-white/20 sm:grid-cols-2 lg:grid-cols-4">{groups.map(({ label, icon: Icon, tools }) => <article key={label} className="group min-h-52 border-b border-r border-black/20 p-5 transition hover:bg-[#dbe7ff] dark:border-white/20 dark:hover:text-[#171717]"><Icon className="text-3xl text-[#ff5538]" /><h3 className="mt-12 font-incognito text-xl font-bold">{label}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 dark:group-hover:text-zinc-700">{tools}</p></article>)}</div>
    </section>
  );
}