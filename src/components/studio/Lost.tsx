"use client";

import Link from "next/link";
import { Arrow, Intro, Studio } from "./Studio";

/**
 * The "page not found" screen. It is a client component on purpose: Next.js puts the not-found screen
 * in the code of every page, and the Upwork pages must not carry the contact details from the footer.
 */
export function Lost() {
  return (
    <Studio>
      <div className="wrap lost">
        <Intro label="Page not found" description="The link may be old, or the page may have moved. These should get you back on track.">
          This page didn’t <em>convert.</em>
        </Intro>
        <p className="lost-links">
          <Link className="button" href="/">Go to the homepage <Arrow /></Link>
          <Link className="text-link" href="/portfolio">See the case studies <Arrow /></Link>
          <Link className="text-link" href="/blogs">Read the insights <Arrow /></Link>
        </p>
      </div>
    </Studio>
  );
}
