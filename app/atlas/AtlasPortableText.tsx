import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { BiLinkExternal } from "react-icons/bi";
import { urlFor } from "@/lib/sanity.image";
import getYoutubeId from "@/app/utils/get-youtubeId";
import type { QuizValueProps, TableValueProps } from "@/types";
import CodeSnippet from "./CodeSnippet";

type PortableImageValue = {
  asset?: { _ref?: string; _id?: string };
  alt?: string;
  caption?: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^-\w]+/g, "-")
    .replace(/--+/g, "-")
    .replace(/^-|-$/g, "");
}

function textValue(children: React.ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) return children.map(textValue).join("");
  if (children && typeof children === "object" && "props" in children) {
    return textValue((children as { props?: { children?: React.ReactNode } }).props?.children);
  }
  return "";
}

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: PortableImageValue }) => {
      if (!value.asset) return null;
      const source = urlFor(value).width(1800).url();
      return (
        <figure className="my-9">
          <div className="atlas-prose-image">
            <Image
              src={source}
              alt={value.alt || value.caption || "Article image"}
              fill
              sizes="(max-width: 760px) 100vw, 780px"
            />
          </div>
          {value.caption ? (
            <figcaption className="atlas-mono text-[10px] text-[var(--atlas-muted)]">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },
    code: ({ value }: { value: { code?: string; filename?: string | null; language?: string } }) => (
      <CodeSnippet
        code={value.code ?? ""}
        filename={value.filename}
        language={value.language}
      />
    ),
    youtube: ({ value }: { value: { url?: string } }) => {
      const videoId = value.url ? getYoutubeId(value.url) : null;
      return videoId ? (
        <div className="my-9 aspect-video overflow-hidden bg-[#10373c]">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title="Embedded video"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : null;
    },
    customTable: ({ value }: { value: TableValueProps }) => {
      const rows = value.table?.rows?.map((row) => row.cells) ?? [];
      if (!rows.length) {
        return <p className="atlas-chip">Table content is unavailable.</p>;
      }
      const [headings, ...body] = rows;
      return (
        <div className="my-8 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            {value.caption ? <caption className="mb-3 text-left font-bold">{value.caption}</caption> : null}
            <thead>
              <tr className="border-y border-[var(--atlas-line)] bg-[color-mix(in_srgb,var(--atlas-river)_8%,transparent)]">
                {headings.map((cell, index) => <th key={`${cell}-${index}`} scope="col" className="px-3 py-3 font-bold">{cell}</th>)}
              </tr>
            </thead>
            <tbody>
              {body.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-[var(--atlas-line)]">
                  {row.map((cell, cellIndex) => <td key={`${cell}-${cellIndex}`} className="px-3 py-3">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
    quiz: ({ value }: { value: QuizValueProps }) => (
      <details className="my-6 border-y border-[var(--atlas-line)] py-4">
        <summary className="cursor-pointer font-bold">{value.question}</summary>
        <p className="mb-1 mt-3 text-[var(--atlas-muted)]">{value.answer}</p>
      </details>
    ),
  },
  block: {
    h2: ({ children }) => {
      const label = textValue(children);
      return <h2 id={slugify(label)}>{children}</h2>;
    },
    h3: ({ children }) => {
      const label = textValue(children);
      return <h3 id={slugify(label)}>{children}</h3>;
    },
    h4: ({ children }) => {
      const label = textValue(children);
      return <h4 id={slugify(label)}>{children}</h4>;
    },
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target={value?.href?.startsWith("http") ? "_blank" : undefined}
        rel={value?.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
        <BiLinkExternal className="ml-1 inline text-[0.8em]" aria-hidden="true" />
      </a>
    ),
    code: ({ children }) => (
      <code className="atlas-mono rounded bg-[color-mix(in_srgb,var(--atlas-river)_10%,transparent)] px-1.5 py-0.5 text-[0.85em] text-[var(--atlas-river)]">
        {children}
      </code>
    ),
  },
};

export default function AtlasPortableText({
  value,
}: {
  value: Parameters<typeof PortableText>[0]["value"];
}) {
  return (
    <div className="atlas-article-body">
      <PortableText value={value} components={components} />
    </div>
  );
}
