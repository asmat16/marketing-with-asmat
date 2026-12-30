import Link from "next/link";
import { Arrow, Intro, Studio } from "@/components/studio/Studio";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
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
