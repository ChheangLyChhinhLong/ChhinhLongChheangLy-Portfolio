import Link from "next/link";
import { BiArrowToRight } from "react-icons/bi";

export default function NotFound() {
  return (
    <main className="atlas-page atlas-not-found">
      <p className="atlas-kicker">404 / off the map</p>
      <h1 className="atlas-display">This page isn&apos;t<br />on the route.</h1>
      <p>The address may have changed, or this page was never published.</p>
      <Link href="/" className="atlas-button atlas-button--citron">
        Return to the atlas <BiArrowToRight aria-hidden="true" />
      </Link>
    </main>
  );
}
