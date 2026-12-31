import type { Metadata } from "next";
import { CreativeShowcase } from "@/components/portfolio-site/CreativeShowcase";
import { CaseGrid } from "@/components/studio/CaseGrid";
import { Intro, Studio } from "@/components/studio/Studio";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Portfolio: Meta & Google Ads Case Studies",
  ogTitle: "Asmat's portfolio: case studies from real ad accounts",
  description:
    "Explore Asmat Ullah’s Meta and Google Ads case studies for eCommerce and lead generation. See campaign decisions, account screenshots, UGC videos and static ads.",
  path: "/portfolio",
});

export default function PortfolioHomePage() {
  return (
    <Studio>
      <div className="wrap folio">
        <Intro label="Portfolio" description="The dark side is where an account started or what went in. The color side is what came out. Open one to see the account screenshot and what I changed. These are individual campaigns, not forecasts for your business.">
          Before me, and after
        </Intro>
        <CaseGrid />
      </div>
      <section id="creative" className="creative section inv">
        <div className="wrap"><CreativeShowcase showContact={false} /></div>
      </section>
    </Studio>
  );
}
