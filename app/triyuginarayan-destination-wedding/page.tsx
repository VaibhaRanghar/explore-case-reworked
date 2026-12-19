import type { Metadata } from "next";
import TriyuginarayanClient from "@/components/TriyuginarayanClient";

export const metadata: Metadata = {
  title: "Triyuginarayan Destination Wedding – Celebrate Your Love in the Land of Lord Shiva",
  description:
    "Plan your Triyuginarayan destination wedding in Uttarakhand with Musafir Trails. Traditional Hindu wedding ceremonies, mandap & floral setup, guest accommodation, and private taxi services.",
  keywords: [
    "Triyuginarayan destination wedding",
    "Triyuginarayan Temple wedding",
    "Himalayan wedding Uttarakhand",
    "Triyuginarayan wedding packages",
    "Rudraprayag destination wedding",
    "Musafir Trails wedding planning",
  ],
  alternates: {
    canonical: "/triyuginarayan-destination-wedding",
  },
  openGraph: {
    title: "Triyuginarayan Destination Wedding | Musafir Trails",
    description:
      "Celebrate your love in the land of Lord Shiva and Goddess Parvati. Thoughtfully planned Triyuginarayan wedding arrangements, guest stays, and travel.",
    url: "https://www.themusafirtrails.com/triyuginarayan-destination-wedding",
    siteName: "The Musafir Trails",
    images: [
      {
        url: "/images/triyuginarayan/triyuginarayan-banner.jpg",
        alt: "Triyuginarayan Temple Destination Wedding in Uttarakhand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Triyuginarayan Destination Wedding | Musafir Trails",
    description:
      "Celebrate your love in the land of Lord Shiva and Goddess Parvati. Thoughtfully planned Triyuginarayan wedding arrangements, guest stays, and travel.",
    images: ["/images/triyuginarayan/triyuginarayan-banner.jpg"],
  },
};

export default function TriyuginarayanWeddingPage() {
  return <TriyuginarayanClient />;
}
