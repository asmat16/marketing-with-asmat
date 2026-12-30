import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioSlideshow } from "@/components/portfolio/PortfolioSlideshow";
import { Studio } from "@/components/studio/Studio";
import { getPortfolioFolder, portfolioFolders } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return portfolioFolders.map((folder) => ({ slug: folder.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const folder = getPortfolioFolder(slug);
  if (!folder) return {};
  const url = `${siteConfig.url}/portfolio/${folder.slug}`;
  return {
    title: `${folder.title} | Paid Ads Case Studies`,
    description: `${folder.tagline}. Real Meta and Google campaign results from Marketing with Asmat.`,
    alternates: { canonical: url },
    robots:
      folder.index === false
        ? { index: false, follow: true, googleBot: { index: false, follow: true } }
        : {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-image-preview": "large" as const,
              "max-snippet": -1,
            },
          },
    openGraph: {
      title: folder.title,
      description: folder.tagline,
      url,
    },
  };
}

export default async function PortfolioFolderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const folder = getPortfolioFolder(slug);

  if (!folder) {
    notFound();
  }

  return (
    <Studio>
      <section className="creative folder inv">
        <div className="wrap"><PortfolioSlideshow folder={folder} /></div>
      </section>
    </Studio>
  );
}
