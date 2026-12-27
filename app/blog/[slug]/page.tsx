import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostClient, { type BlogPost } from "@/components/BlogPostClient";
import blogData from "@/data/blogData.json";

export function generateStaticParams() {
  return blogData.posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogData.posts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `https://www.themusafirtrails.com/blog/${post.slug}`,
      siteName: "The Musafir Trails",
      type: "article",
      images: [
        {
          url: post.image,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogData.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return <BlogPostClient post={post as BlogPost} />;
}
