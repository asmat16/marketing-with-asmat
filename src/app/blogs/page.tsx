import Link from "next/link";
import { Arrow, Intro, Studio } from "@/components/studio/Studio";
import { blogPosts } from "@/lib/blog";
import { pageMeta, siteConfig } from "@/lib/site";

const title = "Guides on Paid Ads, Creative and Customer Acquisition";
const description = "Practical guides for founders deciding who to hire, what to test and how to tell whether paid ads are working.";
const posts = blogPosts.filter((post) => !post.noindex);

export const metadata = pageMeta({ title, description, path: "/blogs" });

export default function BlogsPage() {
  const collection = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: title,
    description,
    url: `${siteConfig.url}/blogs`,
    author: { "@type": "Person", "@id": `${siteConfig.url}/#asmat`, name: "Asmat Ullah" },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteConfig.url}/blogs/${post.slug}`,
      datePublished: post.publishedAt,
      image: `${siteConfig.url}${post.cover}`,
    })),
  };
  return (
    <Studio>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />
      <div className="wrap">
        <Intro label="Insights" description={description}>
          Notes from the <em>ad account.</em>
        </Intro>
        <div className="directory">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blogs/${post.slug}`}>
              <span>{post.category}<small>{post.readingMinutes} min read</small></span>
              <h2>{post.title}</h2>
              <Arrow />
            </Link>
          ))}
        </div>
      </div>
    </Studio>
  );
}
