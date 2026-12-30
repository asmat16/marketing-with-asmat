import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogJsonLd } from "@/components/blog/BlogJsonLd";
import { BlogMarkdown } from "@/components/blog/BlogMarkdown";
import { BlogShare } from "@/components/blog/BlogShare";
import { Arrow, Intro, Questions, Studio } from "@/components/studio/Studio";
import { blogPosts, formatBlogDate, getPost, getRelatedPosts } from "@/lib/blog";
import { pageMeta, siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = pageMeta({ title: post.seoTitle, description: post.description, path: `/blogs/${post.slug}` });
  return {
    ...meta,
    category: post.category,
    authors: [{ name: "Asmat Ullah", url: siteConfig.url }],
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: ["Asmat Ullah"],
      tags: post.tags,
    },
    robots: post.noindex ? { index: false, follow: false } : undefined,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <Studio>
      <BlogJsonLd post={post} />
      <article className="wrap reading">
        <Link className="text-link" href="/blogs">← All insights</Link>
        <Intro label={post.category} description={post.excerpt}>{post.title}</Intro>
        <div className="byline">
          <p><Link href="/#about">Asmat Ullah</Link> · <time dateTime={post.updatedAt}>{formatBlogDate(post.updatedAt)}</time> · {post.readingMinutes} min read</p>
          <BlogShare url={`${siteConfig.url}/blogs/${post.slug}`} title={post.title} />
        </div>
        <div className="prose"><BlogMarkdown content={post.content} /></div>
        {post.faqs.length > 0 && (
          <>
            <h2>Questions &amp; answers</h2>
            <Questions items={post.faqs} />
          </>
        )}
        <h2>Keep reading</h2>
        <div className="lines">
          {getRelatedPosts(post.slug, 2).map((item) => (
            <Link key={item.slug} href={`/blogs/${item.slug}`}>{item.title} <Arrow /></Link>
          ))}
        </div>
      </article>
    </Studio>
  );
}
