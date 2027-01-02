"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { siteConfig } from "@/lib/site";

const links = [
  ["/portfolio", "Portfolio"],
  ["/services", "Services"],
  ["/systems", "Method"],
  ["/about", "About"],
  ["/blogs", "Insights"],
];

const menu = [
  { href: "/portfolio", label: "Case studies", note: "12 accounts, before and after", peek: "/portfolio/creative/kimith-limoncello.jpg" },
  { href: "/services", label: "Services", note: "One team, from ad to order", peek: "/portfolio/creative/performance-ac-technicians.jpg" },
  { href: "/systems", label: "How I work", note: "Find the problem, then fix it", peek: "/portfolio/creative/kimith-wrap-tops.jpg" },
  { href: "/who-i-help", label: "Who I help", note: "DTC, services, agencies", peek: "/portfolio/creative/twin-cities-fence.jpg" },
  { href: "/about", label: "About", note: "The founder’s story and reviews", peek: "/asmat-portrait.jpg" },
  { href: "/blogs", label: "Insights", note: "Notes from the ad account", peek: "/portfolio/creative/kimith-dreams.jpg" },
  { href: "/book", label: "Book a call", note: "Free, 15 minutes", peek: "/portfolio/creative/performance-ac-services.jpg" },
];

function Arrow() {
  return (
    <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Header plus the full-screen menu. The menu sits outside the header so it is not colour-blended with it. */
export function Navigation({ brand, booking }: { brand: ReactNode; booking: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(0);
  const [marker, setMarker] = useState({ i: -1, x: 0, w: 0 });
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    window.dispatchEvent(new CustomEvent("studio:menu", { detail: open }));
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => document.documentElement.classList.remove("menu-open"), []);

  const point = (i: number) => (event: { currentTarget: HTMLElement }) =>
    setMarker({ i, x: event.currentTarget.offsetLeft, w: event.currentTarget.offsetWidth });

  return (
    <>
      <header className={open ? "mast menu-on" : "mast"}>
        {brand}
        <nav className="nav" aria-label="Main" onPointerLeave={() => setMarker((at) => ({ ...at, i: -1 }))}>
          <i
            className="nav-ind"
            aria-hidden="true"
            style={{ "--ix": marker.x, "--iw": marker.w, "--io": marker.i < 0 ? 0 : 1 } as CSSProperties}
          />
          {links.map(([href, label], i) => (
            <Link
              key={href}
              href={href}
              className={marker.i === i ? "on" : undefined}
              aria-current={!href.includes("#") && pathname.startsWith(href) ? "page" : undefined}
              onPointerEnter={point(i)}
              onFocus={point(i)}
              onBlur={() => setMarker((at) => ({ ...at, i: -1 }))}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="mast-end">
          {booking ? (
            <a className="mast-cta" href={siteConfig.links.email}>Email me <Arrow /></a>
          ) : (
            <Link className="mast-cta" href="/book">Book a call <Arrow /></Link>
          )}
          <button
            ref={toggle}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="site-menu" className={open ? "menu open" : "menu"} inert={!open}>
        <div className="menu-in">
          <div className="menu-body">
            <nav className="menu-links" aria-label="All pages">
              {menu.map(({ href, label, note }, i) => (
                <Link
                  key={href}
                  href={href}
                  style={{ "--i": i } as CSSProperties}
                  onClick={() => setOpen(false)}
                  onPointerEnter={() => setPeek(i)}
                  onFocus={() => setPeek(i)}
                >
                  <b>({String(i + 1).padStart(2, "0")})</b>
                  <span>{label}</span>
                  <em>{note}</em>
                </Link>
              ))}
            </nav>
            <div className="menu-peek" aria-hidden="true">
              {menu.map(({ href, peek: src }, i) => (
                <Image key={href} className={peek === i ? "on" : undefined} src={src} width={480} height={600} sizes="360px" loading="lazy" alt="" />
              ))}
            </div>
          </div>
          <div className="menu-foot">
            <span className="note">(Remote, working with US brands)</span>
            <a href={siteConfig.links.email}>{siteConfig.email}</a>
            <a href={siteConfig.links.whatsapp}>WhatsApp</a>
            <a href={siteConfig.links.linkedin}>LinkedIn</a>
            <a href={siteConfig.links.upwork}>Upwork</a>
          </div>
        </div>
      </div>
    </>
  );
}
