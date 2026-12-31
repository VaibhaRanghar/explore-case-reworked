import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Terms & Conditions for booking tours, taxis, Char Dham Yatra, and wedding services with The Musafir Trails, Dehradun.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms & Conditions | The Musafir Trails",
    description:
      "Booking terms, liability disclaimer, itinerary changes, cancellation policy, and jurisdiction for The Musafir Trails.",
    url: "https://www.themusafirtrails.com/terms",
    siteName: "The Musafir Trails",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | The Musafir Trails",
    description:
      "Booking terms, liability disclaimer, itinerary changes, cancellation policy, and jurisdiction for The Musafir Trails.",
  },
};

const sections = [
  {
    title: "1. General Information",
    items: [
      "The information provided on The Musafir Trails website is for general purposes only.",
      "While we make every effort to keep the details accurate and up to date, The Musafir Trails does not guarantee the completeness or reliability of the information provided.",
    ],
  },
  {
    title: "2. Role of The Musafir Trails",
    items: [
      "The Musafir Trails acts solely as a booking agent for services arranged for individuals or groups.",
      "We are not liable for any loss, damage, injury, accident, delay, or other issues caused by third-party providers (e.g., hotels, transport operators, airlines, guides).",
      "This includes damages arising from the ownership, maintenance, use, or operation of vehicles, accommodations, or other service providers, whether or not negligence is involved.",
    ],
  },
  {
    title: "3. Liability Disclaimer",
    intro:
      "The Musafir Trails shall not be responsible for any loss, injury, or damage resulting from circumstances beyond our control, including but not limited to:",
    items: [
      "Acts of God",
      "Fire, accidents, breakdown of machinery or equipment",
      "Government restrictions or regulations",
      "War, riots, civil disturbances",
      "Epidemics, quarantines",
      "Theft, pilferage, or unforeseen delays",
    ],
    closing: "Any extra expenses caused by such situations will be borne by the booking holder.",
  },
  {
    title: "4. Itinerary & Service Changes",
    items: [
      "The Musafir Trails reserves the right to alter, amend, or omit any part of the itinerary or change accommodations, transport, or other arrangements without prior notice.",
      "No refunds or rebates will be given for such changes, but any additional costs must be paid by the booking holder.",
      "We will make every effort to inform guests of such changes in advance or during the tour.",
    ],
  },
  {
    title: "5. Cancellation by The Musafir Trails",
    items: [
      "The Musafir Trails reserves the right to cancel any booking or service if it becomes impracticable to operate, for reasons beyond our control.",
      "In such cases, the booking holder will receive a refund of the booking amount paid.",
      "No further claims or compensation will be entertained.",
    ],
  },
  {
    title: "6. Jurisdiction",
    items: [
      "In case of any disputes between The Musafir Trails and the booking holder (or agent), the matter shall be subject to the jurisdiction of Dehradun Court, India.",
    ],
  },
  {
    title: "7. Our Commitment",
    items: [
      "At The Musafir Trails, we believe our service is our true introduction.",
      "We are committed to building lasting relationships with our clients by delivering excellent travel experiences and the highest level of satisfaction.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main>
      <PageBanner
        image="/images/chardham/chardham-route.jpg"
        tagline="Booking Terms"
        heading="Terms &amp; <em>Conditions</em>"
        subtitle="Please review these terms before booking any tour, taxi, pilgrimage, or wedding service with The Musafir Trails."
      />

      <section className="cd-pkgs">
        <ScrollReveal>
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <div
              style={{
                padding: "1.5rem 1.75rem",
                borderRadius: "10px",
                background: "#0f1c14",
                color: "rgba(255,255,255,.92)",
                borderLeft: "4px solid var(--gold)",
                marginBottom: "2.2rem",
                lineHeight: 1.7,
                fontSize: ".96rem",
              }}
            >
              Welcome to The Musafir Trails. By booking with us or using our services, you agree to the following terms and conditions:
            </div>

            <div style={{ display: "grid", gap: "1.25rem" }}>
              {sections.map((sec) => (
                <div
                  key={sec.title}
                  style={{
                    padding: "1.75rem",
                    borderRadius: "10px",
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,.08)",
                    boxShadow: "0 8px 24px rgba(0,0,0,.04)",
                  }}
                >
                  <h2
                    style={{
                      fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                      fontSize: "1.35rem",
                      color: "var(--forest)",
                      marginBottom: ".85rem",
                    }}
                  >
                    {sec.title}
                  </h2>
                  {sec.intro && (
                    <p style={{ fontSize: ".94rem", color: "#3b463f", lineHeight: 1.65, marginBottom: ".75rem" }}>
                      {sec.intro}
                    </p>
                  )}
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".6rem" }}>
                    {sec.items.map((item, i) => (
                      <li
                        key={i}
                        style={{
                          display: "flex",
                          gap: ".65rem",
                          alignItems: "flex-start",
                          fontSize: ".94rem",
                          lineHeight: 1.65,
                          color: "#3b463f",
                        }}
                      >
                        <span style={{ color: "var(--gold-d)", fontWeight: 700, flexShrink: 0 }}>✦</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {sec.closing && (
                    <p style={{ fontSize: ".94rem", color: "#3b463f", lineHeight: 1.65, marginTop: ".8rem" }}>
                      {sec.closing}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div style={{ marginTop: "2.5rem", display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <Link href="/privacy-policy" className="btn-g">
                <span>Privacy Policy</span>
                <span>→</span>
              </Link>
              <Link href="/contact" className="btn-g">
                <span>Contact Us</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
