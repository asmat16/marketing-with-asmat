import Link from "next/link";
import { Arrow, Intro, Studio } from "@/components/studio/Studio";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Why Your Paid Ads Aren’t Converting",
  description: "Diagnose common advertising problems across creative, landing pages, conversion tracking and follow-up before increasing your ad budget.",
  path: "/constraints",
});

const checks = [
  ["leads", "Plenty of leads, few bookings", "Compare the cost of a booked call by campaign. A $30 lead that books half the time costs less per appointment than a $10 lead that books one time in ten."],
  ["ads", "Costs rise as you scale", "Break out new and returning customers. A campaign that repeatedly reaches existing buyers can make it look cheaper to acquire new customers than it is."],
  ["creatives", "Your best ad is fading", "Compare frequency, click rate and purchases over the same period. If the same people see the ad more often but click less, test a different reason to buy."],
  ["funnel", "Clicks without orders", "Open the ad on a phone and try to buy. Check whether the product, price and promotion match what the ad promised, then look for unexpected shipping fees or checkout friction."],
  ["tracking", "Reports disagree", "Check event duplication, attribution windows, time zones and refunds. Compare order IDs with store records before adding up revenue from two ad platforms."],
  ["crm", "Leads go quiet", "Review the time between enquiry and first response. Try a confirmation with a booking link while the customer still has the offer in mind."],
  ["offer", "Shoppers hesitate", "Read the questions people ask immediately before purchasing. Test one improvement, like a clearer returns policy, before offering a discount."],
  ["complete", "It’s unclear where to start", "Take the last month of spend and work backwards from paid orders or signed jobs. Find the biggest drop between steps and test one change there first."],
];

export default function ConstraintsPage() {
  return (
    <Studio>
      <div className="wrap guide">
        <Intro label="Ad diagnostics" description="Find the symptom you recognize. Here’s the first check I’d run before changing your budget.">
          Where are buyers <em>dropping off?</em>
        </Intro>
        <div className="lines">
          {checks.map(([id, title, check]) => (
            <section key={id} id={id} className="split">
              <h2>{title}</h2><p>{check}</p>
            </section>
          ))}
        </div>
        <Link className="text-link" href="/systems">How I work <Arrow /></Link>
      </div>
    </Studio>
  );
}
