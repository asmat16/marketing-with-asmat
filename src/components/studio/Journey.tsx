import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { CaseStudy } from "@/lib/case-studies";
import { journeys } from "@/lib/journeys";
import { Transition } from "./Transition";

/** Split thumbnail: the same picture, grey on the "before" side and in colour on the "after" side. */
export function JourneyThumb({ study, sizes, still = false }: { study: CaseStudy; sizes: string; /** No page-change animation. */ still?: boolean }) {
  const { tone, photo, trim = 0, from, to } = journeys[study.slug];
  const picture = photo ?? study.image;
  // Margins are relative to the card width, so convert the trimmed height to a share of it.
  const trimmed = trim
    ? { clipPath: `inset(${trim * 100}% 0 0)`, marginTop: `calc(9% - ${(trim * 122 * picture.height) / picture.width}%)` }
    : undefined;
  const kind = photo ? "journey-photo" : "journey-proof";

  const thumb = (
      <div className="journey" data-journey={still ? undefined : ""} style={{ "--tone": tone } as CSSProperties}>
        <div className="journey-side journey-before">
          <Image className={kind} src={picture.src} width={picture.width} height={picture.height} sizes={sizes} style={trimmed} alt="" />
          <p><strong>{from[0]}</strong>{from[1]}</p>
        </div>
        <div className="journey-side journey-after">
          <Image
            className={kind}
            src={picture.src}
            width={picture.width}
            height={picture.height}
            sizes={sizes}
            style={trimmed}
            alt={photo ? `Ad creative for ${study.client}` : study.image.alt}
          />
          <p><strong>{to[0]}</strong>{to[1]}</p>
        </div>
      </div>
  );
  if (still) return thumb;
  return <Transition name={`journey-${study.slug}`} share="morph" update="morph" default="none">{thumb}</Transition>;
}

export function JourneyCard({ study }: { study: CaseStudy }) {
  return (
    <Link className="journey-card" href={`/case-studies/${study.slug}`}>
      <JourneyThumb study={study} sizes="(max-width: 899px) 92vw, 380px" />
      <div className="journey-text">
        <p className="note">{study.niche}</p>
        <h3>{study.client}</h3>
        <p>{journeys[study.slug].win ?? journeys[study.slug].change}</p>
        <span className="text-link">Read case study →</span>
      </div>
    </Link>
  );
}
