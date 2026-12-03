import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";
import { HTMLAttributeAnchorTarget } from "react";
import { siteUrl } from "../../data/site";

export default function RefLink({
  href,
  children,
  className,
  target = "_blank",
}: {
  href: Url;
  children?: React.ReactNode;
  className?: string;
  target?: HTMLAttributeAnchorTarget;
}) {
  const hrefValue = String(href);
  if (!hrefValue || hrefValue === "#" || hrefValue === "undefined") {
    return (
      <span className={className}>
        {children}
      </span>
    );
  }

  if (
    hrefValue.startsWith("#") ||
    hrefValue.startsWith("/") ||
    hrefValue.startsWith("mailto:") ||
    hrefValue.startsWith("tel:")
  ) {
    return (
      <Link href={hrefValue} target={target} rel="noopener" className={className}>
        {children}
      </Link>
    );
  }

  let externalUrl: URL;
  try {
    externalUrl = new URL(hrefValue);
  } catch {
    return (
      <span className={className}>
        {children}
      </span>
    );
  }

  const referral = encodeURIComponent(new URL(siteUrl).hostname);
  const separator = externalUrl.search ? "&" : "?";

  return (
    <Link
      href={`${hrefValue}${separator}ref=${referral}`}
      rel="noopener"
      target={target}
      className={className}
    >
      {children}
    </Link>
  );
}
