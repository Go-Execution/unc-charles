import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_DISPATCHES } from "@/data/siteData";
import { BlogArticleClient } from "@/components/BlogArticleClient";

export function generateStaticParams() {
  return BLOG_DISPATCHES.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_DISPATCHES.find((d) => d.slug === slug);
  if (!post) {
    return { title: "Dispatch Not Found" };
  }
  return {
    title: `${post.title} — The Porch Blog`,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_DISPATCHES.find((d) => d.slug === slug);

  if (!post) {
    notFound();
  }

  const related = BLOG_DISPATCHES.filter((d) => d.slug !== post.slug).slice(
    0,
    2
  );

  return <BlogArticleClient post={post} related={related} />;
}
