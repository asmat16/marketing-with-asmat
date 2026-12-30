import type { Metadata } from "next";
import Link from "next/link";
import { CreativeShowcase } from "@/components/portfolio-site/CreativeShowcase";
import { JourneyCard } from "@/components/studio/Journey";
import { Arrow, Intro, Studio } from "@/components/studio/Studio";
import { allCases, caseCategories } from "@/lib/case-studies";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Portfolio: Meta & Google Ads Case Studies",
  ogTitle: "Asmat's portfolio: case studies from real ad accounts",
  description:
    "Explore Asmat Ullah’s Meta and Google Ads case studies for eCommerce and lead generation. See campaign decisions, account screenshots, UGC videos and static ads.",
  path: "/portfolio",
});

export default async function PortfolioHomePage({ searchParams }: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = caseCategories.find(({ id }) => id === category)?.id ?? "all";
  return (
    <Studio>
      <div className="wrap folio">
        <Intro label="Portfolio" description="The dark side is where an account started or what went in. The color side is what came out. Open one to see the account screenshot and what I changed. These are individual campaigns, not forecasts for your business.">
          Before me, and after
        </Intro>
        <nav className="filters" aria-label="Filter case studies" id="work">
          {caseCategories.map(({ id, label }) => (
            <Link key={id} href={id === "all" ? "/portfolio" : `/portfolio?category=${id}`}
              aria-current={active === id ? "page" : undefined} scroll={false}>{label}</Link>
          ))}
          <a className="text-link down" href="#creative">Creative work <Arrow /></a>
        </nav>
        <div className="journeys">
          {allCases.filter((item) => active === "all" || item.category === active).map((study) => (
            <JourneyCard key={study.slug} study={study} />
          ))}
        </div>
      </div>
      <section id="creative" className="creative section inv">
        <div className="wrap"><CreativeShowcase showContact={false} /></div>
      </section>
    </Studio>
  );
}
