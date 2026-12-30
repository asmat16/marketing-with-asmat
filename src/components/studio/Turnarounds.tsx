"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./Turnarounds.module.css";

const stories = [
  {
    problem: "Each sale costs too much",
    client: "The Lovery",
    slug: "the-lovery-jewelry",
    metric: "Cost per jewelry order",
    from: ["$385", "Week 1"],
    to: ["$162", "Week 16"],
    decision: "Give shoppers a reason to come back.",
    story: "A $1,100 piece of jewelry takes time to choose. I showed shoppers the exact pieces they’d viewed and rewrote the ads around the occasion they were buying for. Weekly orders grew from 17 to 54 on similar spend.",
  },
  {
    problem: "Leads come in, but few book",
    client: "Performance AC",
    slug: "performance-ac-home-services",
    metric: "Cost per booked appointment",
    from: ["$370+", "Ads I paused"],
    to: ["~$139", "Ads I kept"],
    decision: "Pay attention to the calendar.",
    story: "A cheap form fill looked like a win in Meta. I sent booking data back to the platform and compared campaigns by cost per appointment. Three earned more budget. Across the account, 447 appointments led to 119 closed jobs.",
  },
  {
    problem: "I can’t tell which ads drive revenue",
    client: "Wojo Media client",
    slug: "wojo-media-investor-education",
    metric: "Sales pipeline in 30 days",
    from: ["419", "Calls booked"],
    to: ["28", "Program sales"],
    decision: "Trace each sale back to the ad.",
    story: "I connected Meta to Hyros so the team could see which audiences actually bought the program. Two audiences accounted for half the sales. I paused tests that lost money, even when their leads looked cheap.",
  },
];

export function Turnarounds() {
  const [selected, setSelected] = useState(0);
  const current = stories[selected];

  return (
    <section id="turnarounds" aria-labelledby="turnarounds-title" className={styles.band}>
      <div className="head">
        <h2 id="turnarounds-title">
          <span className="l"><span>How I turn</span></span>{" "}
          <span className="l"><span>things around</span></span>
        </h2>
        <p>I start with the sale and work backward to the ad. Pick a problem to see what I changed for a client.</p>
      </div>
      <div className={styles.layout}>
        <fieldset className={styles.choices}>
          <legend className="sr">Which problem sounds familiar?</legend>
          {stories.map(({ problem, slug }, index) => (
            <label key={slug}>
              <input
                type="radio"
                name="acquisition-problem"
                checked={selected === index}
                onChange={() => setSelected(index)}
                aria-controls="turnaround-story"
              />
              {problem}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </label>
          ))}
        </fieldset>
        <div id="turnaround-story" className={`inv ${styles.panel}`} aria-live="polite" aria-atomic="true">
          <article key={current.slug}>
            <p className="note">({current.client} · {current.metric})</p>
            <div className={styles.outcome}>
              <div><strong>{current.from[0]}</strong>{current.from[1]}</div>
              <svg aria-hidden="true" viewBox="0 0 100 38" fill="none">
                <path d="M4 27Q41 2 94 18M76 4l19 14-23 13" />
              </svg>
              <div>
                <strong>
                  {current.to[0]}
                  <svg aria-hidden="true" viewBox="0 0 216 110" preserveAspectRatio="none" fill="none">
                    <path pathLength="1" d="M173 10C121 -2 6 14 5 63S202 119 210 54C215 10 124 2 67 20" />
                  </svg>
                </strong>
                {current.to[1]}
              </div>
            </div>
            <h3>{current.decision}</h3>
            <p className={styles.story}>{current.story}</p>
            <Link className="text-link" href={`/case-studies/${current.slug}`}>
              Read the case study <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
