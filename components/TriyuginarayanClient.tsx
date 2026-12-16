"use client";

import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import data from "@/data/triyuginarayanData.json";

function ReasonIcon({ name }: { name: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--gold-d)",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "temple":
      return (
        <svg {...common}>
          <path d="M12 2v4M8 6h8l2 5H6l2-5Z" />
          <path d="M5 11v10h14V11" />
          <path d="M10 21v-5a2 2 0 0 1 4 0v5" />
        </svg>
      );
    case "mountains":
      return (
        <svg {...common}>
          <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
        </svg>
      );
    case "rituals":
      return (
        <svg {...common}>
          <path d="M12 3c2 3 4 5.5 4 8a4 4 0 1 1-8 0c0-2.5 2-5 4-8Z" />
          <path d="M5 20h14" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
  }
}

export default function TriyuginarayanClient() {
  const { banner, intro, whyChoose, packages, venues, howToReach, bestTime, cta } = data;

  return (
    <main>
      <PageBanner
        image={banner.image}
        tagline={banner.tagline}
        heading={banner.heading}
        subtitle={banner.subtitle}
      />

      {/* ═══ INTRO ═══ */}
      <section className="cd-intro">
        <div
          className="cd-orb"
          style={{
            top: "-180px",
            right: "-180px",
            width: 550,
            height: 550,
            animationDuration: "55s",
          }}
        ></div>
        <div
          className="cd-orb"
          style={{
            bottom: "-130px",
            left: "-130px",
            width: 380,
            height: 380,
            animationDuration: "70s",
            animationDirection: "reverse",
          }}
        ></div>
        <div className="cd-intro-grid" style={{ alignItems: "center" }}>
          <ScrollReveal className="fl">
            <div className="stag">
              <span className="stagline" style={{ background: "var(--gold)" }}></span>
              <span className="stagtxt" style={{ color: "var(--gold)" }}>
                {intro.tagline}
              </span>
            </div>
            <h2 className="sh wh" dangerouslySetInnerHTML={{ __html: intro.heading }} />
            <div style={{ display: "grid", gap: ".95rem", margin: "1.2rem 0 2rem" }}>
              {intro.paragraphs.map((p, i) => (
                <p key={i} className="sp wh">
                  {p}
                </p>
              ))}
            </div>
            <Link href="/contact" className="btn-g">
              <span>Plan Your Wedding</span>
              <span>→</span>
            </Link>
          </ScrollReveal>

          <ScrollReveal className="fr">
            <div style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,.35)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={intro.image}
                alt="Triyuginarayan Temple in Uttarakhand"
                style={{ width: "100%", height: "460px", objectFit: "cover", display: "block" }}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ WHY CHOOSE TRIYUGINARAYAN ═══ */}
      <section className="cd-pkgs">
        <ScrollReveal>
          <div style={{ maxWidth: 760 }}>
            <div className="stag">
              <span className="stagline"></span>
              <span className="stagtxt">{whyChoose.tagline}</span>
            </div>
            <h2 className="sh" dangerouslySetInnerHTML={{ __html: whyChoose.heading }} />
            <p className="sp" style={{ marginTop: "1rem" }}>
              {whyChoose.lead}
            </p>
            <p className="sp" style={{ marginTop: ".75rem" }}>
              {whyChoose.sublead}
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.25rem",
              marginTop: "2.2rem",
            }}
          >
            {whyChoose.reasons.map((item, i) => (
              <div
                key={i}
                style={{
                  padding: "1.6rem",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,.82)",
                  border: "1px solid rgba(0,0,0,.08)",
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "8px",
                    background: "rgba(201,168,76,.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <ReasonIcon name={item.key} />
                </div>
                <h3 style={{ fontSize: "1.06rem", fontWeight: 600, marginBottom: ".5rem" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: ".9rem", opacity: 0.8, lineHeight: 1.55 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ WEDDING PACKAGES ═══ */}
      <section className="cd-include">
        <ScrollReveal>
          <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
            <div className="stag" style={{ justifyContent: "center" }}>
              <span className="stagline" style={{ background: "var(--gold)" }}></span>
              <span className="stagtxt" style={{ color: "var(--gold)" }}>
                {packages.tagline}
              </span>
            </div>
            <h2
              className="sh wh"
              style={{ textAlign: "center" }}
              dangerouslySetInnerHTML={{ __html: packages.heading }}
            />
            <div style={{ maxWidth: 680, margin: "1rem auto 0", display: "grid", gap: ".75rem" }}>
              {packages.intro.map((p, i) => (
                <p key={i} className="sp wh" style={{ textAlign: "center" }}>
                  {p}
                </p>
              ))}
            </div>
            <p
              style={{
                fontSize: ".75rem",
                letterSpacing: ".16em",
                textTransform: "uppercase",
                color: "var(--gold)",
                margin: "2.2rem 0 1.2rem",
              }}
            >
              {packages.listHeading}
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: ".95rem",
                textAlign: "left",
              }}
            >
              {packages.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    flex: "1 1 250px",
                    maxWidth: "280px",
                    padding: "1.05rem 1.2rem",
                    border: "1px solid rgba(255,255,255,.12)",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,.04)",
                    display: "flex",
                    gap: ".65rem",
                    alignItems: "flex-start",
                    color: "rgba(255,255,255,.9)",
                    fontSize: ".9rem",
                    lineHeight: 1.45,
                  }}
                >
                  <span style={{ color: "var(--gold)", fontWeight: 700 }}>✦</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="sp wh" style={{ textAlign: "center", maxWidth: 640, margin: "2rem auto 0" }}>
              {packages.closing}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ VENUES, HOW TO REACH & BEST TIME ═══ */}
      <section className="cd-pkgs">
        <ScrollReveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2.5rem",
              alignItems: "center",
            }}
          >
            <div>
              <div className="stag">
                <span className="stagline"></span>
                <span className="stagtxt">{venues.tagline}</span>
              </div>
              <h2 className="sh" dangerouslySetInnerHTML={{ __html: venues.heading }} />
              <div style={{ marginTop: "1.2rem", display: "grid", gap: ".85rem" }}>
                {venues.paragraphs.map((p, idx) => (
                  <p key={idx} className="sp">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,.12)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={venues.image}
                alt="Triyuginarayan Wedding Venues and Accommodation"
                style={{ width: "100%", height: "380px", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div
            style={{
              marginTop: "5rem",
              padding: "2.5rem",
              borderRadius: "12px",
              background: "rgba(255,255,255,.78)",
              border: "1px solid rgba(0,0,0,.08)",
            }}
          >
            <div className="stag">
              <span className="stagline"></span>
              <span className="stagtxt">{howToReach.tagline}</span>
            </div>
            <h2 className="sh" dangerouslySetInnerHTML={{ __html: howToReach.heading }} />
            <p className="sp" style={{ maxWidth: 700, margin: "1rem 0 1.6rem" }}>
              {howToReach.intro}
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
                marginBottom: "1.4rem",
              }}
            >
              {howToReach.distances.map((d, i) => (
                <div
                  key={i}
                  style={{
                    padding: "1.1rem 1.2rem",
                    borderRadius: "8px",
                    border: "1px solid rgba(201,168,76,.35)",
                    background: "rgba(201,168,76,.07)",
                  }}
                >
                  <div
                    style={{
                      fontSize: ".72rem",
                      fontWeight: 700,
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "var(--gold-d)",
                      marginBottom: ".25rem",
                    }}
                  >
                    {d.from}
                  </div>
                  <div style={{ fontSize: ".98rem", fontWeight: 600 }}>{d.distance}</div>
                </div>
              ))}
            </div>
            <p className="sp" style={{ fontSize: ".88rem", opacity: 0.78, marginBottom: ".65rem" }}>
              {howToReach.note}
            </p>
            <p className="sp">{howToReach.closing}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div
            style={{
              marginTop: "5rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2.5rem",
              alignItems: "center",
            }}
          >
            <div style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,.12)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={bestTime.image}
                alt="Best Time for Triyuginarayan Destination Wedding"
                style={{ width: "100%", height: "360px", objectFit: "cover", display: "block" }}
              />
            </div>

            <div>
              <div className="stag">
                <span className="stagline"></span>
                <span className="stagtxt">{bestTime.tagline}</span>
              </div>
              <h2 className="sh" dangerouslySetInnerHTML={{ __html: bestTime.heading }} />
              <div style={{ marginTop: "1.2rem", display: "grid", gap: ".85rem" }}>
                {bestTime.paragraphs.map((p, idx) => (
                  <p key={idx} className="sp">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className="cd-include">
        <ScrollReveal>
          <div style={{ maxWidth: 740, margin: "0 auto", textAlign: "center" }}>
            <div className="stag" style={{ justifyContent: "center" }}>
              <span className="stagline" style={{ background: "var(--gold)" }}></span>
              <span className="stagtxt" style={{ color: "var(--gold)" }}>
                {cta.tagline}
              </span>
            </div>
            <h2
              className="sh wh"
              style={{ textAlign: "center" }}
              dangerouslySetInnerHTML={{ __html: cta.heading }}
            />
            <div style={{ display: "grid", gap: ".9rem", margin: "1.4rem auto 1.6rem" }}>
              {cta.paragraphs.map((p, i) => (
                <p key={i} className="sp wh" style={{ textAlign: "center" }}>
                  {p}
                </p>
              ))}
            </div>
            <p
              style={{
                color: "var(--gold)",
                fontStyle: "italic",
                fontSize: "1.02rem",
                marginBottom: "2.2rem",
              }}
            >
              {cta.motto}
            </p>
            <Link href="/contact" className="btn-g">
              <span>Discuss Your Wedding Arrangements</span>
              <span>→</span>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
