import type { Metadata } from "next";
import CharDhamClient from "@/components/CharDhamClient";

export const metadata: Metadata = {
  title: "Chardham Yatra Service in Uttarakhand",
  description:
    "Chardham Yatra service in Uttarakhand with packages and private taxi from Haridwar, Dehradun and Rishikesh. Get your free quote today.",
  alternates: {
    canonical: "/chardham-yatra-service-in-uttarakhand",
  },
  openGraph: {
    title: "Chardham Yatra Service in Uttarakhand | The Musafir Trails",
    description:
      "Chardham Yatra service in Uttarakhand with packages and private taxi from Haridwar, Dehradun and Rishikesh. Get your free quote today.",
    url: "https://www.themusafirtrails.com/chardham-yatra-service-in-uttarakhand",
    siteName: "The Musafir Trails",
    images: [
      {
        url: "/images/chardham/chardham-banner.jpg",
        alt: "Kedarnath temple during Chardham Yatra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chardham Yatra Service in Uttarakhand | The Musafir Trails",
    description:
      "Chardham Yatra service in Uttarakhand with packages and private taxi from Haridwar, Dehradun and Rishikesh. Get your free quote today.",
    images: ["/images/chardham/chardham-banner.jpg"],
  },
};

export default function CharDhamPage() {
  return <CharDhamClient />;
}
