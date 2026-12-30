import type { Metadata } from "next";
import Image from "next/image";
import { Arrow, BrandMark, Intro, Studio } from "@/components/studio/Studio";
import { pageMeta, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Book a Free Strategy Call",
    description:
      "Book a free 15-minute strategy call for US DTC brands and lead gen. Bring your ad account, store or landing page, and the one thing you want to fix.",
    path: "/book",
  }),
  robots: { index: true, follow: true },
};

export default function BookPage() {
  return (
    <Studio booking>
      <div className="wrap booking">
        <div>
          <Image src="/asmat-hero.png" width={88} height={88} alt="Asmat Ullah" />
          <Intro label="Free 15-minute strategy call" description="Bring your website, monthly ad spend and one number you want to improve. We’ll pick the first change I’d test, whether or not we work together.">
            Let’s talk <em>growth.</em>
          </Intro>
          <a className="text-link" href={siteConfig.calendly.eventUrl} target="_blank" rel="noopener noreferrer">
            Open directly in Calendly <Arrow />
          </a>
        </div>
        <div className="calendar">
          <p><span className="brand"><BrandMark /></span><span className="note">Free 15-minute call</span></p>
          <iframe
          title={siteConfig.calendly.eventName}
          src={`${siteConfig.calendly.eventUrl}?embed=true&${siteConfig.calendly.embedParams}`}
          width="100%"
          height="790"
          />
        </div>
      </div>
    </Studio>
  );
}
