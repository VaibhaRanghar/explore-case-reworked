import type { Metadata } from "next";
import CharDhamClient from "@/components/CharDhamClient";

export const metadata: Metadata = {
  title: "Char Dham Yatra 2027 – A Sacred Journey Through the Himalayas",
  description:
    "Plan your Char Dham Yatra 2027 with Musafir Trails. Explore Yamunotri, Gangotri, Kedarnath & Badrinath, 10-day itinerary, route map, and private taxi services from Dehradun, Haridwar & Rishikesh.",
  keywords: [
    "Char Dham Yatra tour packages 2027",
    "Char Dham Yatra 2027",
    "Kedarnath tour package",
    "Badrinath Yatra package",
    "Char Dham helicopter booking",
    "Yamunotri Gangotri Yatra package",
    "Char Dham taxi package Haridwar Dehradun",
    "Luxury Char Dham Yatra",
    "Kedarnath Badrinath Do Dham package",
  ],
  alternates: {
    canonical: "/chardham-yatra",
  },
  openGraph: {
    title: "Char Dham Yatra 2027 | Musafir Trails",
    description:
      "Experience the Divine. Discover the Himalayas. Plan your Char Dham Yatra 2027 — Yamunotri, Gangotri, Kedarnath & Badrinath with Musafir Trails.",
    url: "https://www.themusafirtrails.com/chardham-yatra",
    siteName: "The Musafir Trails",
    images: [
      {
        url: "/images/chardham/chardham-banner.jpg",
        alt: "Char Dham Yatra 2027 — Kedarnath, Badrinath, Gangotri and Yamunotri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Char Dham Yatra 2027 | Musafir Trails",
    description:
      "Experience the Divine. Discover the Himalayas. Plan your Char Dham Yatra 2027 — Yamunotri, Gangotri, Kedarnath & Badrinath with Musafir Trails.",
    images: ["/images/chardham/chardham-banner.jpg"],
  },
};

export default function CharDhamPage() {
  return <CharDhamClient />;
}
