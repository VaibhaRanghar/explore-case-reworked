import type { Metadata } from "next";
import TriyuginarayanClient from "@/components/TriyuginarayanClient";

export const metadata: Metadata = {
  title: { absolute: "Triyuginarayan Destination Wedding Packages & Cost" },
  description:
    "Triyuginarayan destination wedding packages with pandit, mandap, decor, stay and transport, from couple-only to 50 guests. Get a quote.",
  alternates: {
    canonical: "/triyuginarayan-destination-wedding-planner-uttarakhand",
  },
  openGraph: {
    title: "Triyuginarayan Destination Wedding Packages & Cost",
    description:
      "Triyuginarayan destination wedding packages with pandit, mandap, decor, stay and transport, from couple-only to 50 guests. Get a quote.",
    url: "https://www.themusafirtrails.com/triyuginarayan-destination-wedding-planner-uttarakhand",
    siteName: "The Musafir Trails",
    images: [
      {
        url: "/images/triyuginarayan/triyuginarayan-banner.jpg",
        alt: "Couple taking pheras at Triyuginarayan temple wedding",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Triyuginarayan Destination Wedding Packages & Cost",
    description:
      "Triyuginarayan destination wedding packages with pandit, mandap, decor, stay and transport, from couple-only to 50 guests. Get a quote.",
    images: ["/images/triyuginarayan/triyuginarayan-banner.jpg"],
  },
};

export default function TriyuginarayanWeddingPage() {
  return <TriyuginarayanClient />;
}
