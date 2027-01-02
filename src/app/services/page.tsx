import Link from "next/link";
import { Arrow, Intro, Studio } from "@/components/studio/Studio";
import { pageMeta, siteConfig } from "@/lib/site";

const title = "Meta Ads, Google Ads & Creative Services for US Brands";
const description = "Media buying, ad creative, landing pages and tracking for US DTC brands and service businesses. See what each service covers and the results behind it.";

export const metadata = pageMeta({ title, description, path: "/services" });

const services = [
  {
    id: "ads",
    name: "Media buying",
    copy: "I manage budgets and campaigns on Meta and Google. Before we scale, we agree on what you can afford to pay for a customer.",
    includes: ["Meta Ads, Google Search, Shopping and Performance Max", "TikTok when the product suits video, LinkedIn for B2B", "A weekly review of what to pause, test and grow"],
    link: ["/case-studies/kimith-athleisure", "KIMITH: $106 to $44 per sale"],
  },
  {
    id: "creative",
    name: "Creative strategy",
    copy: "I turn customer reviews, objections and product launches into ads. Each week we test new angles against what’s already selling.",
    includes: ["Ad angles, hooks and headlines", "Static ads and creator video scripts", "Briefs your designer or creators can work from"],
    link: ["/portfolio#creative", "See the ads"],
  },
  {
    id: "pages",
    name: "Offers & landing pages",
    copy: "I follow the click through your Shopify store or booking page. If an ad promises a bundle or a quote, buyers should find it without hunting for it.",
    includes: ["A walk-through of your page on a phone", "An offer that matches what the ad says", "Product page, landing page and booking form fixes"],
    link: ["/case-studies/the-lovery-jewelry", "The Lovery: $385 to $162 per order"],
  },
  {
    id: "tracking",
    name: "Tracking & follow-up",
    copy: "I check what Meta and Google report against your real orders or booked calls. Then I set up follow-up for the people who didn’t buy or answer.",
    includes: ["Meta Pixel, Conversions API, Tag Manager and GA4", "Ad results matched to orders or CRM records", "Email and SMS for abandoned carts and new leads"],
    link: ["/case-studies/performance-ac-home-services", "Performance AC: 447 booked appointments"],
  },
] as const;

const url = `${siteConfig.url}/services`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      "@id": `${url}#services`,
      name: title,
      itemListElement: services.map(({ id, name, copy }, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name,
          description: copy,
          url: `${url}#${id}`,
          areaServed: { "@type": "Country", name: "United States" },
          provider: { "@type": "Organization", "@id": `${siteConfig.url}/#business`, name: siteConfig.name, url: siteConfig.url },
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Services", item: url },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <Studio>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap guide">
        <Intro label="Services" description="Take one service or all four. I lead the work, and my team helps with creative, pages and follow-up.">
          One team, <em>from ad to order.</em>
        </Intro>
        <div className="lines">
          {services.map(({ id, name, copy, includes, link: [href, label] }) => (
            <section key={id} id={id} className="split">
              <h2>{name}</h2>
              <div>
                <p>{copy}</p>
                <ul>{includes.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className="text-link" href={href}>{label} <Arrow /></Link>
              </div>
            </section>
          ))}
        </div>
        <Link className="text-link" href="/constraints">Not sure which one you need? Find the problem first <Arrow /></Link>
      </div>
    </Studio>
  );
}
