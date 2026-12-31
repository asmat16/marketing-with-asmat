"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { allCases, caseCategories, type CaseCategory } from "@/lib/case-studies";
import { JourneyCard } from "./Journey";
import { Arrow } from "./Studio";

type Filter = CaseCategory | "all";

/** Case study cards with their filter. It runs in the browser so the page itself opens straight away. */
export function CaseGrid() {
  const [active, setActive] = useState<Filter>("all");

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("category");
    const found = caseCategories.find(({ id }) => id === wanted)?.id;
    if (!found) return;
    const frame = requestAnimationFrame(() => setActive(found));
    return () => cancelAnimationFrame(frame);
  }, []);

  const pick = (id: Filter, href: string) => (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    window.history.replaceState(null, "", href);
    setActive(id);
  };

  return (
    <>
      <nav className="filters" aria-label="Filter case studies" id="work">
        {caseCategories.map(({ id, label }) => {
          const href = id === "all" ? "/portfolio" : `/portfolio?category=${id}`;
          return <a key={id} href={href} aria-current={active === id ? "page" : undefined} onClick={pick(id, href)}>{label}</a>;
        })}
        <a className="text-link down" href="#creative">Creative work <Arrow /></a>
      </nav>
      <div className="journeys">
        {allCases.filter((item) => active === "all" || item.category === active).map((study) => (
          <JourneyCard key={study.slug} study={study} />
        ))}
      </div>
    </>
  );
}
