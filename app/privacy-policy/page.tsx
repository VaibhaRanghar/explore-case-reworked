import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Privacy & Security Policy for The Musafir Trails, Dehradun. Learn how we protect and handle your personal and booking information.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | The Musafir Trails",
    description:
      "How The Musafir Trails protects and handles your personal and booking information.",
    url: "https://www.themusafirtrails.com/privacy-policy",
    siteName: "The Musafir Trails",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | The Musafir Trails",
    description:
      "How The Musafir Trails protects and handles your personal and booking information.",
  },
};

const sections = [
  {
    title: "1. Privacy Commitment",
    items: [
      "We respect your privacy and ensure that the personal information you provide to us is kept safe and secure.",
      "Your information may be used to enhance our services, generate awareness for tourism, and promote The Musafir Trails.",
      "We may share personal information only with law enforcement authorities in cases involving suspected illegal activities, fraud, abusive communications, or to protect the rights of The Musafir Trails.",
    ],
  },
  {
    title: "2. Data Security",
    items: [
      "Our website is secured for all online transactions.",
      "When you begin the booking process, you are transferred into a secure zone, which remains active throughout your entire transaction.",
      "We maintain encrypted records of your booking and associated data for security and future reference.",
    ],
  },
  {
    title: "3. Usage Restrictions",
    items: [
      "The content, information, and materials available on The Musafir Trails' website are owned and operated exclusively by The Musafir Trails.",
      "No individual or organization is permitted to use, copy, or reproduce any part of this website's content for commercial purposes without prior written consent.",
    ],
  },
  {
    title: "4. Policy Updates",
    items: [
      "The Musafir Trails reserves the right to update or modify this Privacy & Security Policy at any time.",
      "Any changes will be posted on this page, and continued use of the website implies your agreement with the updated policy.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PageBanner
        image="/images/chardham/chardham-route.jpg"
        tagline="Legal & Trust"
        heading="Privacy &amp; <em>Security Policy</em>"
        subtitle="How The Musafir Trails values your trust and safeguards your personal information."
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
              At The Musafir Trails, we value the trust you place in us and are committed to protecting your privacy and personal information. This policy explains how we handle, use, and safeguard your data.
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
                </div>
              ))}
            </div>

            <div style={{ marginTop: "2.5rem", display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <Link href="/terms" className="btn-g">
                <span>Terms &amp; Conditions</span>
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
