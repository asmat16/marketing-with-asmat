import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { JsonLd } from "@/components/JsonLd";
import { AdWall } from "@/components/studio/AdWall";
import { CampaignStory } from "@/components/studio/CampaignStory";
import { Arrow, BookLink, Fill, Head, Questions, Studio } from "@/components/studio/Studio";
import { Turnarounds } from "@/components/studio/Turnarounds";
import { blogPosts, formatBlogDate } from "@/lib/blog";
import { allCases, creativeWork, ugcVideos } from "@/lib/case-studies";
import { journeys } from "@/lib/journeys";
import { buyerQuestions, homeTitle } from "@/lib/positioning";
import { testimonials } from "@/lib/testimonials";
import { pageMeta, siteConfig } from "@/lib/site";

export const metadata = pageMeta({
  title: homeTitle,
  description: siteConfig.description,
  ogTitle: "Turn ad spend into paying customers with Asmat Ullah",
});

const vars = (values: Record<string, string | number>) => values as CSSProperties;

// The fly-through: five case studies, each placed a little off the centre line.
const flight = allCases.slice(0, 5);
const offsets = [[-0.9, 0.3], [1, 0], [-0.6, 0.4], [0.9, 0.1], [-0.9, 0.2]];
const shortName = (client: string) =>
  client.startsWith("Performance Air") ? "Performance AC" : client.split(" (")[0];

/** Biggest size (as a share of the card width) at which a figure still fits the room it has. */
const statSize = (figure: string, room: number) => {
  const width = [...figure].reduce((sum, char) => sum + (char === "." ? 0.27 : char === "1" ? 0.4 : /\d/.test(char) ? 0.56 : 0.64), 0);
  return Math.min(30, room / width).toFixed(1);
};

/** The result line on a case study card. Words are separate so they can slide in one after another. */
function Win({ text, mark }: { text: string; mark?: string }) {
  return (
    <span className="poster-win">
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className={word === mark ? "mark" : undefined} style={vars({ "--w": i })}>{word}</span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

const stats = [
  ["$20M+", "ad spend managed"],
  ["$100M", "revenue generated"],
  ["8+", "years in media buying"],
];

const services = [
  ["01", "Media buying", "I manage budgets and campaigns on Meta and Google, including Search, Shopping and Performance Max. We agree on what you can afford to pay for a customer before we scale.", "/systems#ads", "/portfolio/case-studies/kimith-meta.jpg"],
  ["02", "Creative strategy", "I turn customer reviews, objections and product launches into ad concepts, scripts and briefs. Each week we test new angles against what’s already selling.", "/systems#content", "/portfolio/creative/kimith-limoncello.jpg"],
  ["03", "Offers & landing pages", "I follow the click through your Shopify store or booking page. If an ad promises a bundle or a quote, buyers should find it without hunting for it.", "/systems#funnel", "/portfolio/creative/performance-ac-services.jpg"],
  ["04", "Tracking & follow-up", "I reconcile Meta and Google conversions with orders or booked calls, then build email and SMS follow-up for abandoned carts and unanswered leads.", "/systems#tracking", "/portfolio/case-studies/performance-ac-leadgen.jpg"],
];

const acts = [
  ["01", "Start with a target.", "For a store, I start with order value, product cost, shipping and returns. For a service business, I look at how often a booked call becomes a customer and what that job is worth. That tells us what we can afford to pay."],
  ["02", "Listen to buyers.", "I look for patterns in customer reviews, support tickets and sales objections. AI helps group similar comments. I go back to the original words before writing a brief."],
  ["03", "Test a reason to buy.", "A product demonstration, a customer story and a price comparison answer different questions. I write the hooks, scripts and briefs around the question most likely to stop a purchase."],
  ["04", "Follow the click.", "I walk through the page on a phone. Does the advertised product appear first? Can buyers see the price and delivery terms? Can a prospect book without waiting for a callback?"],
];

const values = [
  ["Honest numbers", "If an ad is losing money, you hear it from me first."],
  ["Respect for your budget", "I agree on a target with you before I spend more."],
  ["Plain words", "You get short updates you can read without a glossary."],
  ["Always learning", "Every test, good or bad, teaches us what to try next."],
];

const brands = [...new Set(["KIMITH", "The Lovery", "Performance AC", "Ketolibriyum", "Wojo Media", ...creativeWork.map(({ brand }) => brand)])];
const posts = blogPosts.filter((post) => !post.noindex).slice(0, 4);

export default function Home() {
  return (
    <Studio hero>
      <JsonLd />

      <section className="hero">
        <div className="pin">
          <div className="stage">
            <p className="kick">
              <span>(Media buyer · Meta &amp; Google Ads)</span>
              <span>(Remote, working with US brands)</span>
              <span>($20M+ ad spend managed)</span>
            </p>
            <h1>
              <span className="l"><span>I buy the</span></span>{" "}
              <span className="l"><span>cust<span className="eye" data-eye>o<i className="pupil" /></span>mers</span></span>{" "}
              <span className="l"><span>your ads miss</span></span>
            </h1>
            <div className="hero-foot">
              <p>I run Meta and Google Ads for US brands that want more online orders and qualified bookings.</p>
              <BookLink />
              <div className="hero-side">
                <a href="#testimonials" className="trust">
                  <span>
                    {testimonials.map((person) => (
                      <Image key={person.id} src={person.image} width={128} height={128} alt="" />
                    ))}
                  </span>
                  <strong>Trusted by founders and agencies</strong>
                  <em>Read their reviews <Arrow /></em>
                </a>
                <span className="hint">(Scroll to look closer)</span>
              </div>
            </div>
          </div>
          <div className="iris" aria-hidden="true" />
        </div>
      </section>

      <section id="results" className="work inv" style={vars({ "--n": flight.length })}>
        <div className="pin">
          <div className="work-head">
            <span className="tag">Case studies</span>
            <span className="count"><b>01</b> / {String(flight.length).padStart(2, "0")}</span>
            <Link href="/portfolio">All {allCases.length} case studies <Arrow /></Link>
          </div>
          <h2 className="ghost">Before me,<br />and after</h2>
          <div className="cam">
            <div className="track">
              {flight.map((study, i) => {
                const { tone, photo, from, to, win, mark } = journeys[study.slug];
                const Before = from[1].startsWith("spent") ? "b" : "s";
                return (
                  <Link
                    key={study.slug}
                    className="plane"
                    href={`/case-studies/${study.slug}`}
                    style={vars({ "--i": i, "--x": offsets[i][0], "--y": offsets[i][1] })}
                    data-tilt
                    data-cursor="View"
                  >
                    <span className="poster" style={vars({ "--tone": tone, "--mark": mark?.[1] ?? tone, "--stat": statSize(to[0], photo ? 64 : 90) })}>
                      <span className="poster-top">
                        <span>{study.platform}</span>
                        <span>{study.niche.split(" · ")[0]}</span>
                      </span>
                      {win && <Win text={win} mark={mark?.[0]} />}
                      {photo && <Image className="poster-photo" src={photo.src} width={photo.width} height={photo.height} sizes="240px" alt="" />}
                      <span className="poster-fig">
                        <span className="poster-from"><Before>{from[0]}</Before> {from[1]}</span>
                        <strong>{to[0]}</strong>
                        <em>{to[1]}</em>
                      </span>
                    </span>
                    <span className="plane-cap">
                      <b>{shortName(study.client)}</b>
                      <i>Read case study <Arrow /></i>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="iris iris-out" aria-hidden="true" />
        </div>
      </section>

      <section className="say" data-trail={creativeWork.slice(0, 10).map(({ src }) => src).join(",")}>
        <div className="trail" aria-hidden="true" />
        <p className="tag">What I do</p>
        <Fill className="sentence">I start with the sale and work backward to the ad. Media buying, creative, landing pages and tracking, led by me and backed by my team.</Fill>
        <ul className="facts">
          {stats.map(([number, label]) => (
            <li key={label}><b>{number}</b><span>{label}</span></li>
          ))}
        </ul>
        <a className="rated rv" href={siteConfig.links.upwork}>
          <strong>Top Rated Plus</strong>
          <span><b>On Upwork <Arrow /></b>1,800+ hours completed, $200,000+ earned</span>
        </a>
      </section>

      <section className="wall">
        <Head lines={["Some of the", "ads I’ve made"]}>
          Static ads and creator videos for stores and service businesses. Tap or point at a video to play it.
        </Head>
        <AdWall />
        <div className="wall-foot">
          <p className="note">({creativeWork.length} static ads · {ugcVideos.length} creator videos)</p>
          <Link className="text-link" href="/portfolio#creative">See all the ads <Arrow /></Link>
        </div>
      </section>

      <section id="services" className="svc">
        <Head lines={["One team", "from ad to order"]}>
          The person on your call leads the work in your ad account.{" "}
          <Link href="/systems">How I work</Link>
        </Head>
        <ul id="capabilities" className="svc-list">
          {services.map(([num, name, text, href, picture]) => (
            <li key={name}>
              <Link className="svc-row" href={href} data-peek={picture}>
                <span className="index">{num}</span>
                <span className="svc-t">{name}</span>
                <span className="svc-x">{text}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <div className="peek" aria-hidden="true" />
      </section>

      <CampaignStory />

      <section className="method inv" style={vars({ "--n": acts.length + 1 })}>
        <div className="pin">
          <div className="work-head">
            <span className="tag">Start with the sale</span>
            <span className="bar"><i /></span>
            <Link href="/systems">The full method <Arrow /></Link>
          </div>
          <h2 className="method-h">How I work</h2>
          <div className="slide">
            {acts.map(([num, title, copy]) => (
              <article key={num} className="act">
                <span className="act-n" aria-hidden="true">{num}</span>
                <div className="act-in">
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
            <article className="act act-end">
              <div className="act-in">
                <p className="tag">Every week</p>
                <h3>Review and reinvest.</h3>
                <p>I review which ads led to purchases and appointments. Then we decide what to pause, what to test and where another dollar could pay off.</p>
                <BookLink />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="lesson">
        <p className="tag">What the dashboard leaves out</p>
        <Fill className="sentence">A cheap lead can be an expensive way to get a customer.</Fill>
      </section>
      <Turnarounds />

      <section id="testimonials" className="proof">
        <Head lines={["In their", "words"]}>
          Founders and agency owners I’ve worked with. Each name links to their LinkedIn profile.
        </Head>
        <div className="quotes">
          {testimonials.map((person) => (
            <figure key={person.id}>
              <blockquote>“{person.quote}”</blockquote>
              <figcaption>
                <a href={person.linkedin}>
                  <Image src={person.image} width={144} height={144} alt="" />
                  <span><strong>{person.name} <Arrow /></strong><small>{person.role}</small></span>
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="tag strip-tag">Brands I’ve made ads for</p>
        <div className="strip mq">
          {[false, true].map((copy) => (
            <ul key={String(copy)} className="mq-track" aria-hidden={copy || undefined}>
              {brands.map((brand) => <li key={brand}>{brand}</li>)}
            </ul>
          ))}
        </div>
        
      </section>

      <section id="about" className="bio">
        <Head lines={["You talk to", "the person", "running your ads"]} />
        <div className="founder">
          <p className="tag">The founder’s story</p>
          <blockquote>
            <p>When I was building my career, there were moments when I wished someone could sit beside me, understand my challenges, show me what I was missing and help me find a better way forward.</p>
            <p>I promised myself that if I ever built a company, I would become that person for others.</p>
            <p>Today, alongside a team of talented people and the most powerful technology of our generation, that’s exactly what I’m building.</p>
            <footer><strong>Asmat</strong> Founder</footer>
          </blockquote>
        </div>
        <div className="bio-grid">
          <div className="bio-values">
            <p className="tag">My vision</p>
            <p className="bio-vision">Every brand I work with should know what a new customer costs and which ad brought them in.</p>
            <p className="tag">What I value</p>
            <dl>
              {values.map(([name, text]) => (
                <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
              ))}
            </dl>
          </div>
          <div className="bio-side">
            <div className="bio-photo">
              <Image src="/asmat-portrait.jpg" width={858} height={1024} sizes="(max-width: 899px) 60vw, 300px" alt="Asmat Ullah" />
            </div>
            <div className="bio-copy">
              <p id="direct-answer">I’m Asmat Ullah, founder of Marketing with Asmat, a media buyer and performance marketer. We work remotely with US brands, mostly Shopify stores in apparel, beauty and jewelry, and service businesses that rely on booked calls.</p>
              <p>I spent four years at an agency helping manage 30+ client accounts at a time. That’s where I learned to ask what happened after the lead came in.</p>
              <p>I use AI to sort customer feedback and draft creative variations. I choose what to test and where to spend based on your margins, orders and sales conversations.</p>
              <BookLink>Talk to me</BookLink>
            </div>
          </div>
        </div>
      </section>

      <section className="posts">
        <Head lines={["Insights"]}>
          Notes on hiring a media buyer, tracking and creative testing.{" "}
          <Link href="/blogs">All articles</Link>
        </Head>
        <div className="rows">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blogs/${post.slug}`}>
              <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
              <span className="t">{post.title}</span>
              <span className="note">{post.category} · {post.readingMinutes} min</span>
              <Arrow />
            </Link>
          ))}
        </div>
      </section>

      <section id="answers" className="faq">
        <Head lines={["Before", "you book"]}>
          Short answers to what founders ask first.{" "}
          <Link href="/blogs/hire-ai-performance-marketer-2027">2027 guide to hiring a media buyer</Link>
        </Head>
        <Questions items={buyerQuestions} />
      </section>
    </Studio>
  );
}
