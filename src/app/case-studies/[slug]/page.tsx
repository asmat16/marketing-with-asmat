import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseBody } from "@/components/studio/CaseBody";
import { CloseIcon } from "@/components/studio/CloseIcon";
import { Studio } from "@/components/studio/Studio";
import { allCases } from "@/lib/case-studies";
import { caseTitles } from "@/lib/journeys";
import { pageMeta, siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allCases.map(({ slug }) => ({ slug }));
}

function getStudy(slug: string) {
  return allCases.find((item) => item.slug === slug) ?? notFound();
}

/** Whole sentences only, up to what a search result shows. */
function shorten(text: string) {
  const sentences = text.match(/.+?[.!?](?=\s|$)\s*/g) ?? [text];
  let short = sentences[0];
  for (const next of sentences.slice(1)) {
    if ((short + next).trim().length > 165) break;
    short += next;
  }
  return short.trim();
}

export async function generateMetadata({ params }: Props) {
  const study = getStudy((await params).slug);
  const title = caseTitles[study.slug];
  const meta = pageMeta({
    path: `/case-studies/${study.slug}`,
    title,
    description: shorten(study.summary),
  });
  return { ...meta, title: { absolute: title } };
}

export default async function StudyPage({ params }: Props) {
  const study = getStudy((await params).slug);
  const at = allCases.indexOf(study);
  const step = (by: number) => `/case-studies/${allCases[(at + by + allCases.length) % allCases.length].slug}`;
  const { image } = study;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    genre: "Case study",
    headline: study.headline,
    description: study.summary,
    mainEntityOfPage: `${siteConfig.url}/case-studies/${study.slug}`,
    author: { "@type": "Person", "@id": `${siteConfig.url}/#asmat`, name: "Asmat Ullah" },
    image: siteConfig.url + image.src,
  };
  return (
    <Studio>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <article className="wrap case-page">
        <div className="case-bar">
          <span>Case {String(at + 1).padStart(2, "0")} / {allCases.length}</span>
          <Link href={step(-1)}>← <em>Previous</em></Link>
          <Link href={step(1)}><em>Next</em> →</Link>
          <Link className="case-close" href="/portfolio">Close <CloseIcon /></Link>
        </div>
        <CaseBody study={study} page />
      </article>
    </Studio>
  );
}
