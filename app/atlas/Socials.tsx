"use client";

import { useSocialProfile } from "@/app/providers";
import { getSocialLinks, type SocialPlatformId } from "@/lib/social-data";

export default function AtlasSocials({
  platforms,
  variant = "row",
}: {
  platforms?: SocialPlatformId[];
  variant?: "row" | "list";
}) {
  const { links, email } = useSocialProfile();
  const profiles = getSocialLinks(links, email, platforms);

  if (!profiles.length) return null;

  return (
    <ul className={variant === "row" ? "flex flex-wrap gap-x-4 gap-y-2" : "grid"}>
      {profiles.map(({ id, name, url, icon: Icon }) => (
        <li key={id}>
          <a
            href={url}
            target={id === "email" ? undefined : "_blank"}
            rel={id === "email" ? undefined : "noopener noreferrer"}
            aria-label={`${id === "email" ? "Email" : "Open"} ${name}`}
            className={variant === "row" ? "inline-flex min-h-9 items-center gap-2 text-xs font-bold text-white/75 transition hover:text-[var(--atlas-citron)]" : "atlas-social-link"}
          >
            <span className={variant === "row" ? "text-base" : "atlas-social-icon"}><Icon aria-hidden="true" /></span>
            {variant === "list" ? <span>{name}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
