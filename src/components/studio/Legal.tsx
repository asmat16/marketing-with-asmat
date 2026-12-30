import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import { Intro, Studio } from "./Studio";

export function MailLink() {
  return <a href={siteConfig.links.email}>{siteConfig.email}</a>;
}

/** Plain page for the privacy policy, terms and disclaimer. */
export function Legal({ title, summary, sections }: {
  title: string;
  summary: string;
  sections: [heading: string, body: ReactNode][];
}) {
  return (
    <Studio>
      <article className="wrap reading legal">
        <Intro label="Last updated December 31, 2026" description={summary}>{title}</Intro>
        {sections.map(([heading, body]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {body}
          </section>
        ))}
      </article>
    </Studio>
  );
}
