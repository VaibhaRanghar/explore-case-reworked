import type { Metadata } from "next";
import BlogListClient from "@/components/BlogListClient";

export const metadata: Metadata = {
  title: "Blog & Travel Guides | The Musafir Trails",
  description:
    "Read Uttarakhand travel guides, Char Dham Yatra taxi route tips, vehicle comparisons, and trip planning advice from The Musafir Trails.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Travel Guides | The Musafir Trails",
    description:
      "Practical route guides, vehicle comparisons, and planning tips for Uttarakhand & the Himalayas.",
    url: "https://www.themusafirtrails.com/blog",
    siteName: "The Musafir Trails",
  },
};

export default function BlogPage() {
  return <BlogListClient />;
}
