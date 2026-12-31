import type { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = {
  title: { absolute: "About Musafir Trails | Travel Agency in Dehradun" },
  description:
    "Meet The Musafir Trails, a Dehradun travel agency for Char Dham Yatra, Uttarakhand tours and taxi booking. Know our team and services.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Musafir Trails | Travel Agency in Dehradun",
    description:
      "Meet The Musafir Trails, a Dehradun travel agency for Char Dham Yatra, Uttarakhand tours and taxi booking. Know our team and services.",
    url: "https://www.themusafirtrails.com/about",
    siteName: "The Musafir Trails",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Musafir Trails | Travel Agency in Dehradun",
    description:
      "Meet The Musafir Trails, a Dehradun travel agency for Char Dham Yatra, Uttarakhand tours and taxi booking. Know our team and services.",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
