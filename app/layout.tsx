import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import Loader from "@/components/Loader";
import WhatsAppFab from "@/components/WhatsAppFab";
import BackToTop from "@/components/BackToTop";
import JsonLd from "@/components/JsonLd";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.themusafirtrails.com"),
  title: {
    default: "Taxi Service in Uttarakhand | Musafir Trails Dehradun",
    template: "%s | The Musafir Trails",
  },
  description:
    "Book a taxi service in Uttarakhand for Char Dham, airport transfers and outstation trips. Tour packages from Dehradun. Call Musafir Trails.",
  keywords: [
    "Char Dham Yatra package 2026",
    "Uttarakhand tour packages",
    "Dehradun travel agency",
    "Kedarnath Badrinath tour package",
    "Taxi service in Dehradun",
    "Musafir Trails",
    "Rishikesh rafting package",
    "Chopta Tungnath trek",
    "Char Dham helicopter booking",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Taxi Service in Uttarakhand | Musafir Trails Dehradun",
    description:
      "Book a taxi service in Uttarakhand for Char Dham, airport transfers and outstation trips. Tour packages from Dehradun. Call Musafir Trails.",
    url: "https://www.themusafirtrails.com/",
    siteName: "The Musafir Trails",
    images: [
      {
        url: "/musafir_logo-02.png",
        width: 1200,
        height: 630,
        alt: "The Musafir Trails Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taxi Service in Uttarakhand | Musafir Trails Dehradun",
    description:
      "Book a taxi service in Uttarakhand for Char Dham, airport transfers and outstation trips. Tour packages from Dehradun. Call Musafir Trails.",
    images: ["/musafir_logo-02.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/musafir_logo-02.png", sizes: "192x192", type: "image/png" },
      { url: "/musafir_logo-02.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/musafir_logo-02.png",
    apple: "/musafir_logo-02.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${dmSans.variable} ${playfair.variable}`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-4VHGEWP2MG"
          strategy="afterInteractive"
        />
        <Script id="google-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-4VHGEWP2MG');
          `}
        </Script>
        <JsonLd />
        <Loader />
        <CustomCursor />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFab />
        <BackToTop />
      </body>
    </html>
  );
}
