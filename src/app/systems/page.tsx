import Link from "next/link";
import { Arrow, Intro, Studio } from "@/components/studio/Studio";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Customer Acquisition Strategy for Meta & Google Ads",
  description: "How Asmat Ullah sets acquisition targets, plans creative tests and measures Meta and Google Ads against orders and qualified appointments.",
  path: "/systems",
});

const steps = [
  ["onboarding", "Start with a target", "For a store, I start with order value, product cost, shipping and returns. For a service business, I look at how often a booked call becomes a customer and what that job is worth. That tells us what we can afford to pay."],
  ["who-you-serve", "Listen to buyers", "I look for patterns in customer reviews, support tickets and sales objections. AI helps group similar comments. I go back to the original words before writing a brief."],
  ["content", "Test a reason to buy", "A product demonstration, a customer story and a price comparison answer different questions. I write the hooks, scripts and creative briefs around the question most likely to stop a purchase."],
  ["ads", "Choose the channel", "I use Meta to introduce products to new audiences and Google Search or Shopping to reach people comparing options. I separate branded searches so they don’t hide the cost of finding new buyers."],
  ["funnel", "Follow the click", "I walk through the page on a phone. Does the advertised product appear first? Can buyers see the price and delivery terms? Can a prospect book without waiting for a callback?"],
  ["tracking", "Check the numbers", "I check the Meta Pixel, Conversions API, Google Tag Manager and GA4 against orders or CRM records. If the same sale gets credit twice, I fix measurement before changing budget."],
  ["follow-up", "Review and reinvest", "I build follow-up for abandoned checkouts and new leads, then review which ads led to purchases and appointments. Each week we decide what to pause, what to test and where another dollar could pay off."],
];

export default function SystemsPage() {
  return (
    <Studio>
      <div className="wrap guide">
        <Intro label="How I work" description="The first question I ask a founder is how much a new customer is worth. That answer shapes everything from the ad brief to the budget.">
          Find the problem, <em>then fix it.</em>
        </Intro>
        <div className="lines">
          {steps.map(([id, title, copy]) => (
            <section key={id} id={id} className="split">
              <h2>{title}</h2><p>{copy}</p>
            </section>
          ))}
        </div>
        <Link className="text-link" href="/portfolio">See the case studies <Arrow /></Link>
      </div>
    </Studio>
  );
}
