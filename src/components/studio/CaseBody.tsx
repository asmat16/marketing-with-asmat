"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { allCases, type CaseStudy } from "@/lib/case-studies";
import { JourneyThumb } from "./Journey";
import { CloseIcon } from "./CloseIcon";

/** Account screenshot that opens larger on top of the page, with its own Close button. */
function Screenshot({ study }: { study: CaseStudy }) {
  const box = useRef<HTMLDialogElement>(null);
  const { image } = study;
  return (
    <figure className="case-shot">
      <button type="button" onClick={() => box.current?.showModal()} aria-label="Make the account screenshot bigger">
        <Image src={image.src} width={image.width} height={image.height} alt={image.alt} unoptimized />
      </button>
      <figcaption>
        <b>How to read this screenshot</b>
        <p>{study.screenshotNote}</p>
      </figcaption>
      <dialog
        ref={box}
        className="case-zoom"
        aria-label="Account screenshot"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <button type="button" className="case-close" onClick={() => box.current?.close()}>Close <CloseIcon /></button>
        <Image src={image.src} width={image.width} height={image.height} alt={image.alt} unoptimized loading="lazy" />
      </dialog>
    </figure>
  );
}

/** One full case study. The case study page and the pop-up viewer both use it. */
export function CaseBody({ study, page = false }: { study: CaseStudy; page?: boolean }) {
  const at = allCases.indexOf(study);
  const prev = allCases[(at - 1 + allCases.length) % allCases.length];
  const next = allCases[(at + 1) % allCases.length];
  const Title = page ? "h1" : "h2";
  const parts = [
    ["The challenge", [study.challenge]],
    ["The plan", study.plan],
    ["What I did", study.execution],
    ["The outcome", study.outcome],
  ] as const;

  return (
    <div className="case-body">
      <div className="case-top">
        <div>
          <ul className="case-chips">
            <li>{study.platform}</li>
            <li>{study.period}</li>
            {[study.website, study.instagram].map((link) => link && (
              <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a></li>
            ))}
          </ul>
          <p className="case-client">{study.client}</p>
          <Title id={page ? undefined : "case-title"}>{study.headline}</Title>
          <p className="case-sum">{study.summary}</p>
        </div>
        <JourneyThumb study={study} sizes="380px" still />
      </div>
      <dl className="case-stats">
        {study.metrics.map((metric) => (
          <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>
        ))}
      </dl>
      {study.clientNote && <p className="case-note">{study.clientNote}</p>}
      <div className="case-parts">
        {parts.map(([title, points], i) => (
          <section key={title}>
            <h3><span>0{i + 1}</span>{title}</h3>
            {points.length === 1
              ? <p>{points[0]}</p>
              : <ul>{points.map((text) => <li key={text}>{text}</li>)}</ul>}
          </section>
        ))}
      </div>
      <Screenshot study={study} />
      <div className="case-ask">
        <p>Want results like this for your account? Bring it to a free 15-minute call.</p>
        <Link className="button" href="/book">Book a free strategy call</Link>
      </div>
      <nav className="case-more" aria-label="More case studies">
        <Link href={`/case-studies/${prev.slug}`}><small>← Previous case study</small>{prev.client}</Link>
        <Link href={`/case-studies/${next.slug}`}><small>Next case study →</small>{next.client}</Link>
      </nav>
    </div>
  );
}
