import Link from "next/link";
import { Arrow, Intro, Studio } from "@/components/studio/Studio";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Media Buying for US DTC Brands, Service Businesses & Agencies",
  description: "Meta and Google Ads for US Shopify brands, B2B and B2C lead generation teams and agencies. Compare engagements and relevant case studies.",
  path: "/who-i-help",
});

const audiences = [
  ["DTC & Shopify brands", "If orders get more expensive every time you raise spend, I’ll review your offer, product page and creative alongside your campaigns. My eCommerce work includes women’s apparel, jewelry, skincare and beauty.", "KIMITH: 1,428 orders", "kimith-athleisure"],
  ["Service businesses", "If your team has plenty of leads but an empty calendar, I’ll connect your CRM to the campaigns and measure the cost of a qualified appointment. We’ll check which leads actually became customers.", "Performance AC: 119 closed jobs", "performance-ac-home-services"],
  ["Agencies", "If your team needs someone to take ownership of client accounts, I can handle media buying and creative strategy alongside your account managers. I spent four years working inside an agency.", "Wojo Media client: 419 sales calls", "wojo-media-investor-education"],
];

export default function WhoIHelpPage() {
  return (
    <Studio>
      <div className="wrap guide">
        <Intro label="Who I help">What counts as a <em>win?</em></Intro>
        <div className="lines">
          {audiences.map(([title, copy, label, slug]) => (
            <section key={slug} className="split">
              <h2>{title}</h2>
              <div>
                <p>{copy}</p>
                <Link className="text-link" href={`/case-studies/${slug}`}>{label} <Arrow /></Link>
              </div>
            </section>
          ))}
        </div>
      </div>
    </Studio>
  );
}
