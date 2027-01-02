import { Bio, FounderStory, Reviews } from "@/components/studio/About";
import { Head, Intro, Studio } from "@/components/studio/Studio";
import { pageMeta, siteConfig } from "@/lib/site";

const title = "About Asmat Ullah, Media Buyer & Performance Marketer";
const description = "Meet Asmat Ullah, founder of Marketing with Asmat. Read why he started it, how he works with US brands and what founders say about his Meta and Google Ads.";

export const metadata = pageMeta({ title, description, path: "/about" });

const facts = [
  ["8+", "years in media buying"],
  ["$20M+", "ad spend managed"],
  ["30+", "client accounts at a time, at an agency"],
];

const url = `${siteConfig.url}/about`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": `${siteConfig.url}/#asmat`,
        name: "Asmat Ullah",
        jobTitle: "Media buyer and performance marketer",
        url,
        image: `${siteConfig.url}/asmat-portrait.jpg`,
        worksFor: { "@type": "Organization", "@id": `${siteConfig.url}/#business`, name: siteConfig.name, url: siteConfig.url },
        sameAs: [siteConfig.links.linkedin, siteConfig.links.upwork, siteConfig.links.instagram, siteConfig.links.facebook],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "About", item: url },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <Studio>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap about">
        <Intro label="About" description="I’m Asmat Ullah. I lead the work in your ad account, and my team helps me get it done.">
          The person behind <em>your ads.</em>
        </Intro>
        <FounderStory />
        <Bio />
        <ul className="facts">
          {facts.map(([number, label]) => (
            <li key={label}><b>{number}</b><span>{label}</span></li>
          ))}
        </ul>
        <section id="reviews">
          <Head lines={["In their words"]}>
            Founders and agency owners I’ve worked with. Each name links to their LinkedIn profile.
          </Head>
          <Reviews full />
        </section>
      </div>
    </Studio>
  );
}
