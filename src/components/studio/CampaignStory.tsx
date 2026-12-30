"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./CampaignStory.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Purchase conversion value and cost per purchase for each campaign in the KIMITH Ads Manager screenshot. */
const campaigns = [
  { revenue: 149793, cost: 33.35, kept: true },
  { revenue: 100726, cost: 44.73, kept: true },
  { revenue: 75429, cost: 42.04, kept: true },
  { revenue: 15087, cost: 69.2, kept: false },
  { revenue: 9786, cost: 74.75, kept: false },
  { revenue: 5144, cost: 94.89, kept: false },
  { revenue: 4337, cost: 98.34, kept: false },
];
const highest = Math.max(...campaigns.map(({ revenue }) => revenue));
const total = 360302;
const dollars = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;

const steps = [
  "KIMITH sells women’s athleisure. Before I took over, each sale cost $106.60 in ads.",
  "I ran seven campaigns side by side. Each bar shows the sales one campaign brought in.",
  "Four campaigns sold little and paid $69 or more for each sale. I switched those off.",
  "The budget went to the other three, with new ads for each product drop. The account averaged $44.29 a sale.",
];

const ads = ["kimith-limoncello", "kimith-new-arrivals"];

export function CampaignStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-height: 541px)", () => {
        const captions = gsap.utils.toArray<HTMLElement>("[data-step]");
        gsap.set(captions.slice(1), { y: 24 });
        gsap.set("[data-bar]", { "--grow": 0 });
        gsap.set("[data-label]", { opacity: 0 });
        gsap.set("[data-ad]", { yPercent: 130, rotation: 8 });
        gsap.set("[data-after]", { yPercent: 110 });
        const sum = root.current?.querySelector<HTMLElement>("[data-total]");
        const counter = { value: 0 };
        const count = () => {
          if (sum) sum.textContent = dollars(counter.value);
        };
        count();
        const tl = gsap.timeline({
          defaults: { duration: 0.5, ease: "power2.inOut" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
        });
        const say = (index: number, at: number) =>
          tl
            .to(captions[index - 1], { opacity: 0, y: -24, duration: 0.25 }, at)
            .to(captions[index], { opacity: 1, y: 0, duration: 0.3 }, at + 0.2);

        say(1, 0.4);
        tl.to("[data-bar]", { "--grow": 1, stagger: 0.07 }, 0.5)
          .to("[data-label]", { opacity: 1, stagger: 0.035 }, 0.6)
          .to("[data-before]", { yPercent: -110 }, 0.9)
          .to("[data-after]", { yPercent: 0 }, 0.9)
          .to(counter, { value: total, duration: 0.9, onUpdate: count }, 0.5);
        say(2, 1.9);
        tl.to("[data-off]", { opacity: 0.38, stagger: 0.1 }, 2.1).to("[data-status]", { opacity: 1, stagger: 0.1 }, 2.1);
        say(3, 3.3);
        tl.to("[data-off]", { opacity: 0, duration: 0.3 }, 3.3)
          .to("[data-ad]", { yPercent: 0, rotation: 0, stagger: 0.12, duration: 0.7, ease: "power3.out" }, 3.4)
          .to({}, { duration: 0.7 });
        return () => {
          if (sum) sum.textContent = dollars(total);
        };
      });
    },
    { scope: root },
  );

  return (
    <section id="story" ref={root} className={styles.story} aria-labelledby="story-title">
      <div className={styles.stage}>
        <div className={`wrap ${styles.layout}`}>
          <div className={styles.top}>
            <div>
              <p className="tag">One account, up close</p>
              <h2 id="story-title">Five weeks inside one ad account</h2>
              <div className={styles.steps}>
                {steps.map((text) => (
                  <p key={text} data-step>{text}</p>
                ))}
              </div>
            </div>
            <dl className={styles.totals}>
              <div>
                <dt>Total revenue generated</dt>
                <dd data-total>{dollars(total)}</dd>
              </div>
              <div>
                <dt>Cost per sale</dt>
                <dd className={styles.swap}>
                  <span data-before aria-hidden="true">$106.60</span>
                  <span data-after>$44.29</span>
                </dd>
              </div>
            </dl>
          </div>
          <div className={styles.chart}>
            <ol aria-label="Conversion value and cost per sale in each campaign">
              {campaigns.map(({ revenue, cost, kept }, i) => (
                <li key={cost} data-off={kept ? undefined : ""} style={{ "--share": revenue / highest } as CSSProperties}>
                  <p className={styles.value} data-label>
                    <strong>{dollars(revenue)}</strong>
                    <span>conversion value</span>
                  </p>
                  <i data-bar />
                  <p className={styles.cost} data-label>
                    <b>Campaign {i + 1}{!kept && <em data-status> (off)</em>}</b>
                    <span>${cost.toFixed(2)} <small>cost per sale</small></span>
                  </p>
                </li>
              ))}
            </ol>
            <div className={styles.ads}>
              {ads.map((name) => (
                <div key={name} data-ad>
                  <Image src={`/portfolio/creative/${name}.jpg`} fill sizes="(max-width: 760px) 30vw, 380px" alt="KIMITH ad creative" />
                </div>
              ))}
            </div>
          </div>
          <Link className="button" href="/case-studies/kimith-athleisure">Read the KIMITH case study <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
