import type { Metadata } from "next";
import ToursClient from "@/components/ToursClient";

export const metadata: Metadata = {
  title: { absolute: "Tour Packages Company in Uttarakhand | The Musafir Trails" },
  description:
    "Musafir Trails is a tour packages company in Uttarakhand for family, trek, wildlife and pilgrimage trips. Ask for a custom quote.",
  alternates: {
    canonical: "/tours-in-uttarakhand",
  },
  openGraph: {
    title: "Tour Packages Company in Uttarakhand | The Musafir Trails",
    description:
      "Musafir Trails is a tour packages company in Uttarakhand for family, trek, wildlife and pilgrimage trips. Ask for a custom quote.",
    url: "https://www.themusafirtrails.com/tours-in-uttarakhand",
    siteName: "The Musafir Trails",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tour Packages Company in Uttarakhand | The Musafir Trails",
    description:
      "Musafir Trails is a tour packages company in Uttarakhand for family, trek, wildlife and pilgrimage trips. Ask for a custom quote.",
  },
};

export default function ToursPage() {
  return <ToursClient />;
}
