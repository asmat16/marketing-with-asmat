import Image from "next/image";
import Link from "next/link";
import { testimonials } from "@/lib/testimonials";
import { Arrow, BookLink } from "./Studio";

const values = [
  ["Honest numbers", "If an ad is losing money, you hear it from me first."],
  ["Respect for your budget", "I agree on a target with you before I spend more."],
  ["Plain words", "You get short updates you can read without a glossary."],
  ["Always learning", "Every test, good or bad, teaches us what to try next."],
];

/** Founder's story, shared by the homepage and the About page. */
export function FounderStory() {
  return (
      <div className="founder">
        <p className="tag">The founder’s story</p>
        <blockquote>
          <p>When I was building my career, there were moments when I wished someone could sit beside me, understand my challenges, show me what I was missing and help me find a better way forward.</p>
          <p>I promised myself that if I ever built a company, I would become that person for others.</p>
          <p>Today, alongside a team of talented people and the most powerful technology of our generation, that’s exactly what I’m building.</p>
          <footer><strong>Asmat</strong> Founder</footer>
        </blockquote>
      </div>
  );
}

/** Vision, values, portrait and short biography. */
export function Bio({ more = false }: { more?: boolean }) {
  return (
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
            {more && <Link className="text-link" href="/about">More about me <Arrow /></Link>}
          </div>
        </div>
      </div>
  );
}

/** Client reviews. The homepage shows one sentence from each, word for word. The About page shows them whole. */
export function Reviews({ full = false }: { full?: boolean }) {
  return (
      <div className="quotes">
        {testimonials.map((person) => (
          <figure key={person.id}>
            <blockquote>“{full ? person.quote : person.excerpt}”</blockquote>
            <figcaption>
              <a href={person.linkedin}>
                <Image src={person.image} width={144} height={144} alt="" />
                <span><strong>{person.name} <Arrow /></strong><small>{person.role}</small></span>
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
  );
}
