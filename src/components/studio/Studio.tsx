import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import { Navigation } from "./Navigation";
import { CaseViewer } from "./CaseViewer";
import { StudioMotion } from "./StudioMotion";
import { Transition } from "./Transition";
import "./studio.css";

const sans = Geist({ subsets: ["latin"], variable: "--studio-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--studio-mono" });

export function Arrow() {
  return (
    <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The logo: the A mark and the business name. */
export function BrandMark() {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 39 34">
        <path d="M0 33 15 1h10L10 33H0ZM17.3 28 26.8 7.8 39 33H28.3l-2.2-5Z" />
      </svg>
      {siteConfig.name}
    </>
  );
}

function Brand() {
  return (
    <Link className="brand" href="/#top" aria-label={`${siteConfig.name}, home`}>
      <BrandMark />
    </Link>
  );
}

export function BookLink({ children = "Book a free strategy call" }: { children?: ReactNode }) {
  return <Link className="button" href="/book">{children}<Arrow /></Link>;
}

/** Headline lines that rise out of their own masks. */
export function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <Fragment key={line}>
      {i > 0 && " "}
      <span className="l"><span>{line}</span></span>
    </Fragment>
  ));
}

export function Head({ lines, children }: { lines: string[]; children?: ReactNode }) {
  return (
    <div className="head">
      <h2><Lines lines={lines} /></h2>
      {children && <p>{children}</p>}
    </div>
  );
}

/** Sentence that fills in word by word as it is read. */
export function Fill({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`fill ${className}`}>
      {children.split(" ").map((word, i) => (
        <Fragment key={i}><span className="w">{word}</span>{" "}</Fragment>
      ))}
    </p>
  );
}

const pages = [
  ["/portfolio", "Case studies"],
  ["/services", "Services"],
  ["/who-i-help", "Who I help"],
  ["/systems", "How I work"],
  ["/constraints", "Ad diagnostics"],
  ["/about", "About"],
  ["/blogs", "Insights"],
  ["/book", "Book a call"],
];

const services = [
  ["/services#ads", "Media buying"],
  ["/services#creative", "Creative strategy"],
  ["/services#pages", "Offers & landing pages"],
  ["/services#tracking", "Tracking & follow-up"],
  ["/portfolio#creative", "UGC and static ads"],
];

export function Studio({ children, booking = false, hero = false }: {
  children: ReactNode;
  booking?: boolean;
  hero?: boolean;
}) {
  return (
    <Transition enter="page" exit="page" default="none">
      <div id="top" className={`studio ${sans.variable} ${mono.variable}${hero ? " home" : ""}`}>
        <Navigation brand={<Brand />} booking={booking} />
        <main>{children}</main>
        <footer id="contact">
          {!booking && (
            <section className="cta inv">
              <div className="cta-l">
                <h2><Lines lines={["What’s", "costing you", "customers?"]} /></h2>
                <p className="cta-say">Free 15-minute strategy call.</p>
                <p>Bring your website and one stubborn number. In 15 minutes we’ll trace it back to your ads, offer or follow-up and pick the first thing to test.</p>
                <ul className="reach">
                  <li><a href={siteConfig.links.whatsapp}>WhatsApp me →</a></li>
                  <li><a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a></li>
                  <li><a href={siteConfig.links.email}>{siteConfig.email}</a></li>
                </ul>
              </div>
              <div className="cta-r">
                <p className="tag">Bring to the call</p>
                <ol>
                  <li>Your store or landing page</li>
                  <li>A rough monthly ad budget</li>
                  <li>One number you want to improve</li>
                </ol>
                <Link className="cta-book" href="/book">Book my 15-minute call <i><Arrow /></i></Link>
                <p className="note">You don’t need to share logins.</p>
              </div>
            </section>
          )}
          <div className="foot inv">
            <div className="foot-top">
              <p>Meta and Google Ads for US DTC brands and service businesses that want more online orders and qualified bookings.</p>
              {booking
                ? <a className="text-link" href={siteConfig.links.email}>Email me <Arrow /></a>
                : <Link className="text-link" href="/book">Book a call <Arrow /></Link>}
            </div>
            <div className="wordmark" aria-hidden="true">
              <svg viewBox="0 0 1000 126">
                <text x="0" y="119" textLength="1000" lengthAdjust="spacingAndGlyphs">ASMAT ULLAH</text>
              </svg>
            </div>
            <div className="foot-cols">
              <div>
                <p className="note">(Pages)</p>
                <ul>{pages.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
              </div>
              <div>
                <p className="note">(Services)</p>
                <ul>{services.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
              </div>
              <div>
                <p className="note">(Contact)</p>
                <ul>
                  <li><a href={siteConfig.links.email}>{siteConfig.email}</a></li>
                  <li><a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a></li>
                  <li><a href={siteConfig.links.whatsapp}>WhatsApp</a></li>
                </ul>
              </div>
              <div>
                <p className="note">(Social)</p>
                <ul>
                  <li><a href={siteConfig.links.linkedin}>LinkedIn</a></li>
                  <li><a href={siteConfig.links.instagram}>Instagram</a></li>
                  <li><a href={siteConfig.links.facebook}>Facebook</a></li>
                </ul>
              </div>
              <div>
                <p className="note">(Hire)</p>
                <ul>
                  <li><a href={siteConfig.links.upwork}>Upwork, Top Rated Plus</a></li>
                  <li><a href={siteConfig.links.fiverr}>Fiverr</a></li>
                </ul>
              </div>
            </div>
            <div className="foot-base">
              <span>© {new Date().getFullYear()} {siteConfig.name}</span>
              <nav className="foot-legal" aria-label="Legal">
                <Link href="/privacy">Privacy policy</Link>
                <Link href="/terms">Terms and conditions</Link>
                <Link href="/disclaimer">Disclaimer</Link>
              </nav>
              <span>Remote, working with US brands</span>
              <a className="to-top" href="#top">Back to top ↑</a>
            </div>
          </div>
        </footer>
        {!booking && (
          <a className="talk" href={siteConfig.links.whatsapp} aria-label="Talk to Asmat on WhatsApp">
            <Image src="/portfolio/asmat-profile.jpg" width={80} height={80} alt="" />
            <span>Talk to Asmat<small>Replies on WhatsApp</small></span>
          </a>
        )}
        <i className="progress" aria-hidden="true" />
        <CaseViewer />
        <StudioMotion />
      </div>
    </Transition>
  );
}

export function Intro({ label, children, description }: {
  label: string;
  children: ReactNode;
  description?: string;
}) {
  return (
    <div className="intro">
      <p className="tag">{label}</p>
      <h1>{children}</h1>
      {description && <p className="lead">{description}</p>}
    </div>
  );
}

export function Questions({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="questions">
      {items.map(({ q, a }) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
