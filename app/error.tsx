"use client";

import { useEffect } from "react";
import Link from "next/link";
import { BiRefresh } from "react-icons/bi";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Portfolio page failed to render", error);
  }, [error]);

  return (
    <main className="atlas-page atlas-not-found" role="alert">
      <p className="atlas-kicker">Page error / unable to load</p>
      <h1 className="atlas-display">This page hit<br />a rough patch.</h1>
      <p>Try loading it again. If the problem continues, return to the atlas and open another page.</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="atlas-button atlas-button--citron" onClick={reset}>
          Try again <BiRefresh aria-hidden="true" />
        </button>
        <Link href="/" className="atlas-button atlas-button--quiet">Return home</Link>
      </div>
    </main>
  );
}
