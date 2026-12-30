import { Legal, MailLink } from "@/components/studio/Legal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Disclaimer",
  description:
    "How to read the case studies, numbers and articles on the Marketing with Asmat website. Past results are not a promise of future results.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <Legal
      title="Disclaimer"
      summary="How to read the numbers, case studies and articles on this site."
      sections={[
        ["Past results", <p key="p">The case studies show what happened in specific ad accounts at a specific time. Your results depend on your product, prices, budget, website, sales team and market. I can’t promise that you’ll get the same numbers.</p>],
        ["Where the numbers come from", <p key="p">Figures come from ad platforms, tracking tools and client reports. Those tools count sales in different ways, so their numbers may not match a store’s own records. Career totals are estimates across the accounts I’ve worked on.</p>],
        ["Screenshots", <p key="p">Some screenshots are cropped or have details covered to protect clients.</p>],
        ["Reviews", <p key="p">Reviews describe one person’s experience of working with me. Yours may be different.</p>],
        ["General information", <p key="p">The articles are general information about advertising. They aren’t legal, tax or financial advice.</p>],
        ["Other companies", <p key="p">Marketing with Asmat isn’t owned or endorsed by Meta, Google, TikTok, Shopify, Upwork or Fiverr. Their names belong to them.</p>],
        ["Questions", <p key="p">If a number on this site isn’t clear, email <MailLink /> and I’ll explain it.</p>],
      ]}
    />
  );
}
