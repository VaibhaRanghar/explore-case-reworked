"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import data from "@/data/triyuginarayanData.json";
import siteData from "@/data/siteData.json";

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
  const { banner, sliderPackages, intro, whyChoose, packages, venues, howToReach, bestTime, cta } =
    data;

  const sliderRef = useRef<HTMLDivElement>(null);
  const [quote, setQuote] = useState({ name: "", weddingDate: "", guests: "" });
  const [quoteStatus, setQuoteStatus] = useState<"idle" | "filling" | "sent">("idle");
  const [sentUrl, setSentUrl] = useState("");

  const scrollSlider = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    const amount = 340;
    sliderRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  const now = new Date();
  const minDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const handleQuickQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quote.name.trim() || !quote.weddingDate || quote.weddingDate < minDate || !quote.guests) return;

    const text = `Hello Musafir Trails, I would like a quick quote for a Triyuginarayan Destination Wedding.\n• Name: ${quote.name}\n• Wedding Date: ${quote.weddingDate}\n• No. of Guests: ${quote.guests}`;
    const waUrl = `https://api.whatsapp.com/send?phone=91${siteData.whatsappNumber}&text=${encodeURIComponent(text)}`;

    setSentUrl(waUrl);
    setQuoteStatus("filling");
    setTimeout(() => {
      setQuoteStatus("sent");
      window.location.assign(waUrl);
      setQuote({ name: "", weddingDate: "", guests: "" });
    }, 800);
  };

  return (
    <main>
      <style>{`
        @keyframes qqWaveSlosh {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes qqPress {
          0% { transform: scale(1); }
          25% { transform: scale(0.93); }
          65% { transform: scale(1.01); }
          100% { transform: scale(1); }
        }
        .qq-submit-btn {
          position: relative;
          overflow: hidden;
          padding: 0 1.45rem;
          background: #143322;
          color: #ffffff;
          border: 1px solid #143322;
          border-radius: 6px;
          font-weight: 700;
          font-size: .78rem;
          letter-spacing: .1em;
          text-transform: uppercase;
          cursor: pointer;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          transition: background 0.25s ease, border-color 0.25s ease, transform 0.22s ease, box-shadow 0.25s ease, color 0.35s ease;
        }
        .qq-submit-btn:hover:not(:disabled) {
          background: #1f4f35;
          border-color: var(--gold);
          box-shadow: 0 8px 22px rgba(20, 51, 34, 0.3);
          transform: translateY(-2px);
        }
        .qq-submit-btn.is-active {
          animation: qqPress 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          border-color: var(--gold);
          color: #0f1c14;
        }
        .qq-wave-fill {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 140%;
          transform: translateY(105%);
          transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
          z-index: 0;
        }
        .qq-submit-btn.is-active .qq-wave-fill {
          transform: translateY(-10%);
        }
        .qq-wave-svg {
          width: 200%;
          height: 22px;
          display: block;
          animation: qqWaveSlosh 1.1s linear infinite;
        }
        .qq-label {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: opacity 0.28s ease, transform 0.28s ease;
        }
        .reach-card {
          margin-top: 5rem;
          padding: 2.5rem;
          border-radius: 12px;
          background: rgba(255,255,255,.82);
          border: 1px solid rgba(0,0,0,.08);
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 2.2rem;
          align-items: center;
        }
        .reach-distances {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        @media (max-width: 768px) {
          .reach-card {
            margin-top: 3rem;
            padding: 1.35rem;
            grid-template-columns: minmax(0, 1fr);
            gap: 1.5rem;
          }
          .reach-distances {
            grid-template-columns: minmax(0, 1fr);
            gap: .75rem;
          }
        }
      `}</style>
      {/* ═══ HERO WITH QUICK QUOTE FORM (No Call/WhatsApp buttons, no dots) ═══ */}
      <section
        style={{
          position: "relative",
          minHeight: "82vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "7.5rem 1.5rem 4.5rem",
          backgroundImage: `linear-gradient(180deg, rgba(15,28,20,0.68) 0%, rgba(15,28,20,0.82) 100%), url(${banner.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 820, width: "100%", margin: "0 auto" }}>
          <div className="stag" style={{ justifyContent: "center" }}>
            <span className="stagline" style={{ background: "var(--gold)" }}></span>
            <span className="stagtxt" style={{ color: "var(--gold)" }}>
              {banner.tagline}
            </span>
          </div>
          <h1
            className="sh wh"
            style={{ textAlign: "center", fontSize: "clamp(2.2rem, 5vw, 3.8rem)", marginTop: ".5rem" }}
            dangerouslySetInnerHTML={{ __html: banner.heading }}
          />
          <p
            className="sp wh"
            style={{ textAlign: "center", margin: ".9rem auto 2.5rem", maxWidth: 620, opacity: 0.9 }}
          >
            {banner.subtitle}
          </p>

          {/* Inline Quick Quote Form (3 fields + button, no Wedding Type) */}
          <form
            onSubmit={handleQuickQuote}
            style={{
              background: "#ffffff",
              color: "#1a241e",
              borderRadius: "10px",
              padding: "1.25rem",
              boxShadow: "0 20px 50px rgba(0,0,0,0.28)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: ".9rem",
              alignItems: "end",
              textAlign: "left",
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: ".68rem",
                  fontWeight: 700,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "#6b7280",
                  marginBottom: ".35rem",
                }}
              >
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Your name"
                value={quote.name}
                onChange={(e) => setQuote({ ...quote, name: e.target.value })}
                style={{
                  width: "100%",
                  padding: ".7rem .85rem",
                  border: "1px solid #d1d5db",
                  borderRadius: "6px",
                  fontSize: ".92rem",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: ".68rem",
                  fontWeight: 700,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "#6b7280",
                  marginBottom: ".35rem",
                }}
              >
                Wedding Date
              </label>
              <input
                type="date"
                required
                min={minDate}
                value={quote.weddingDate}
                onChange={(e) => setQuote({ ...quote, weddingDate: e.target.value })}
                style={{
                  width: "100%",
                  padding: ".7rem .85rem",
                  border: "1px solid #d1d5db",
                  borderRadius: "6px",
                  fontSize: ".92rem",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: ".68rem",
                  fontWeight: 700,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "#6b7280",
                  marginBottom: ".35rem",
                }}
              >
                No. of Guests
              </label>
              <input
                type="number"
                required
                min={1}
                placeholder="e.g. 50"
                value={quote.guests}
                onChange={(e) => setQuote({ ...quote, guests: e.target.value })}
                style={{
                  width: "100%",
                  padding: ".7rem .85rem",
                  border: "1px solid #d1d5db",
                  borderRadius: "6px",
                  fontSize: ".92rem",
                  outline: "none",
                }}
              />
            </div>

            {quoteStatus === "sent" && sentUrl ? (
              <a
                href={sentUrl}
                className="qq-submit-btn is-active"
                style={{ textDecoration: "none" }}
              >
                <span className="qq-wave-fill" aria-hidden="true">
                  <span
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      background: "#c9a84c",
                    }}
                  />
                </span>
                <span className="qq-label">✓ Open WhatsApp →</span>
              </a>
            ) : (
              <button
                type="submit"
                disabled={quoteStatus !== "idle"}
                className={`qq-submit-btn ${quoteStatus !== "idle" ? "is-active" : ""}`}
              >
                <span className="qq-wave-fill" aria-hidden="true">
                  <svg
                    className="qq-wave-svg"
                    viewBox="0 0 240 24"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,12 C30,2 60,22 90,12 C120,2 150,22 180,12 C210,2 225,18 240,12 L240,24 L0,24 Z"
                      fill="#c9a84c"
                    />
                  </svg>
                  <span
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      background: "#c9a84c",
                      marginTop: "-1px",
                    }}
                  />
                </span>
                <span className="qq-label">
                  {quoteStatus === "filling" ? "✓ Thank You!" : "Get a Quick Quote"}
                </span>
              </button>
            )}
          </form>
        </div>
      </section>

      {/* ═══ PACKAGE SLIDER (No card headings, only image + subtext + Enquire) ═══ */}
      <section className="cd-pkgs">
        <ScrollReveal>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "2rem",
            }}
          >
            <div>
              <div className="stag">
                <span className="stagline"></span>
                <span className="stagtxt">Wedding Tiers</span>
              </div>
              <h2 className="sh">
                Curated <em>Celebrations</em>
              </h2>
            </div>

            <div style={{ display: "flex", gap: ".6rem" }}>
              <button
                type="button"
                onClick={() => scrollSlider("left")}
                aria-label="Previous packages"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  border: "1px solid rgba(201,168,76,.6)",
                  background: "transparent",
                  color: "var(--gold-d)",
                  fontSize: "1.2rem",
                  cursor: "pointer",
                }}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => scrollSlider("right")}
                aria-label="Next packages"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  border: "1px solid rgba(201,168,76,.6)",
                  background: "transparent",
                  color: "var(--gold-d)",
                  fontSize: "1.2rem",
                  cursor: "pointer",
                }}
              >
                ›
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            style={{
              display: "flex",
              gap: "1.5rem",
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              paddingBottom: "1rem",
              scrollbarWidth: "none",
            }}
          >
            {sliderPackages.map((item, idx) => (
              <div
                key={idx}
                style={{
                  flex: "0 0 300px",
                  scrollSnapAlign: "start",
                  background: "#ffffff",
                  borderRadius: "10px",
                  overflow: "hidden",
                  border: "1px solid rgba(0,0,0,.08)",
                  boxShadow: "0 10px 30px rgba(0,0,0,.06)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`Triyuginarayan Destination Wedding — ${item.subtext}`}
                  style={{ width: "100%", height: "320px", objectFit: "cover", display: "block" }}
                />
                <div
                  style={{
                    padding: "1.35rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    flex: 1,
                    gap: "1.1rem",
                  }}
                >
                  <p style={{ fontSize: ".92rem", lineHeight: 1.55, color: "#3b463f", margin: 0 }}>
                    {item.subtext}
                  </p>
                  <Link
                    href="/contact"
                    style={{
                      display: "block",
                      textAlign: "center",
                      padding: ".75rem 1rem",
                      border: "1px solid var(--gold-d)",
                      borderRadius: "4px",
                      color: "#0f1c14",
                      fontSize: ".76rem",
                      fontWeight: 600,
                      letterSpacing: ".14em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                    }}
                  >
                    ENQUIRE
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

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
            <div style={{ display: "grid", gap: "1.15rem", margin: "1.4rem 0 2.2rem" }}>
              {intro.paragraphs.map((p, i) => (
                <p key={i} className="sp wh" style={{ maxWidth: "100%" }}>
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
            <div
              style={{
                width: "100%",
                maxWidth: "500px",
                margin: "0 auto",
                aspectRatio: "1 / 1",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 24px 60px rgba(0,0,0,.35)",
                background: "#0a130e",
              }}
            >
              <video
                src="/images/triyuginarayan/wedding/triyuginarayan-destination-wedding.mp4"
                poster="/images/triyuginarayan/wedding/triyuginarayan-temple-wedding-couple.jpg"
                autoPlay
                muted
                loop
                playsInline
                controls
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ WHY CHOOSE TRIYUGINARAYAN ═══ */}
      <section className="cd-pkgs">
        <ScrollReveal>
          <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", display: "grid", placeItems: "center" }}>
            <div className="stag" style={{ justifyContent: "center" }}>
              <span className="stagline"></span>
              <span className="stagtxt">{whyChoose.tagline}</span>
            </div>
            <h2
              className="sh"
              style={{ textAlign: "center" }}
              dangerouslySetInnerHTML={{ __html: whyChoose.heading }}
            />
            <p className="sp" style={{ margin: "1rem auto 0", textAlign: "center" }}>
              {whyChoose.lead}
            </p>
            <p className="sp" style={{ margin: ".75rem auto 0", textAlign: "center" }}>
              {whyChoose.sublead}
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              placeContent: "center",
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
          <div style={{ maxWidth: 1060, margin: "0 auto", textAlign: "center" }}>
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
            <div style={{ maxWidth: 680, margin: "1rem auto 0", display: "grid", gap: ".75rem", placeContent: "center" }}>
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
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                placeContent: "center",
                gap: "1rem",
                textAlign: "left",
                alignItems: "stretch",
              }}
            >
              {packages.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: "1.15rem 1.25rem",
                    border: "1px solid rgba(255,255,255,.12)",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,.04)",
                    display: "flex",
                    gap: ".7rem",
                    alignItems: "flex-start",
                    color: "rgba(255,255,255,.9)",
                    fontSize: ".9rem",
                    lineHeight: 1.5,
                  }}
                >
                  <span style={{ color: "var(--gold)", fontWeight: 700, flexShrink: 0 }}>✦</span>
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
          <div className="reach-card">
            <div>
              <div className="stag">
                <span className="stagline"></span>
                <span className="stagtxt">{howToReach.tagline}</span>
              </div>
              <h2 className="sh" dangerouslySetInnerHTML={{ __html: howToReach.heading }} />
              <p className="sp" style={{ margin: "1rem 0 .85rem", maxWidth: "100%" }}>
                {howToReach.intro}
              </p>
              <p className="sp" style={{ fontSize: ".88rem", opacity: 0.78, marginBottom: ".75rem", maxWidth: "100%" }}>
                {howToReach.note}
              </p>
              <p className="sp" style={{ maxWidth: "100%" }}>{howToReach.closing}</p>
            </div>

            <div className="reach-distances">
              {howToReach.distances.map((d, i) => (
                <div
                  key={i}
                  style={{
                    padding: "1.25rem",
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
                      marginBottom: ".3rem",
                    }}
                  >
                    {d.from}
                  </div>
                  <div style={{ fontSize: "1rem", fontWeight: 600 }}>{d.distance}</div>
                </div>
              ))}
            </div>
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
            <div style={{ display: "grid", gap: ".9rem", margin: "1.4rem auto 1.6rem", placeContent: "center" }}>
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
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "1rem",
                marginTop: "2.4rem",
                paddingTop: "1.8rem",
                borderTop: "1px solid rgba(255,255,255,.1)",
                fontSize: ".88rem",
                color: "rgba(255,255,255,.78)",
              }}
            >
              <span>Planning guides:</span>
              <Link
                href="/blog/triyuginarayan-temple-wedding-cost-booking-guide"
                style={{
                  color: "var(--gold)",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                Triyuginarayan wedding cost
              </Link>
              <span style={{ opacity: 0.4 }}>·</span>
              <Link
                href="/blog/best-time-triyuginarayan-temple-wedding-2027"
                style={{
                  color: "var(--gold)",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                best time for a temple wedding
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
