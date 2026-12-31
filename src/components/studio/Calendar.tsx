"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";

const ORIGIN = "https://calendly.com";
const SRC = `${siteConfig.calendly.eventUrl}?embed_domain=www.marketingwithasmat.pro&embed_type=Inline&embed=true&${siteConfig.calendly.embedParams}`;

/** Calendly calendar that grows to fit its content, so a phone scrolls the page and not a box inside it. */
export function Calendar() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onMessage = ({ origin, source, data }: MessageEvent) => {
      if (origin !== ORIGIN || source !== frame.current?.contentWindow) return;
      if (typeof data?.event !== "string" || !data.event.startsWith("calendly.")) return;
      setReady(true);
      const next = data.event === "calendly.page_height" ? parseInt(data.payload?.height, 10) : NaN;
      if (next > 300) setHeight(Math.min(next, 2400));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="calendar-frame">
      {!ready && <p className="calendar-wait" role="status">Loading the calendar…</p>}
      <iframe
        ref={frame}
        title={siteConfig.calendly.eventName}
        src={SRC}
        width="100%"
        style={height ? { height } : undefined}
        onLoad={() => setReady(true)}
      />
    </div>
  );
}
