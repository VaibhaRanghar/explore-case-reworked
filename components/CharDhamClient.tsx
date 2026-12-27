"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import chardhamData from "@/data/chardhamData.json";

function PrepIcon({ name }: { name: string }) {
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
    case "registration":
      return (
        <svg {...common}>
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="m9 14 2 2 4-4" />
        </svg>
      );
    case "medical":
      return (
        <svg {...common}>
          <path d="M12 2v20M2 12h20" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
    case "clothing":
      return (
        <svg {...common}>
          <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
        </svg>
      );
    case "trek":
      return (
        <svg {...common}>
          <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
        </svg>
      );
    case "documents":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="M15 8h2M15 12h2M7 16h10" />
        </svg>
      );
    case "weather":
      return (
        <svg {...common}>
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      );
  }
}

export default function CharDhamClient() {
  const [selectedDham, setSelectedDham] = useState(0);
  const [imgFading, setImgFading] = useState(false);
  const dhamDetailRef = useRef<HTMLDivElement>(null);

  const {
    banner,
    intro,
    dhams,
    routeMap,
    itinerary,
    taxiServices,
    bestTime,
    thingsToKnow,
    whyChoose,
    cta,
  } = chardhamData;
  const dham = dhams[selectedDham];

  const handleSelectDham = (i: number) => {
    dhamDetailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (i === selectedDham) return;
    setImgFading(true);
    setTimeout(() => {
      setSelectedDham(i);
      setImgFading(false);
    }, 150);
  };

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
        <div className="cd-intro-grid">
          <ScrollReveal className="fl">
            <div className="stag">
              <span className="stagline" style={{ background: "var(--gold)" }}></span>
              <span className="stagtxt" style={{ color: "var(--gold)" }}>
                {intro.tagline}
              </span>
            </div>
            <h2 className="sh wh" dangerouslySetInnerHTML={{ __html: intro.heading }} />
            {intro.paragraphs.map((p, i) => (
              <p
                key={i}
                className="sp wh"
                style={{
                  margin: i === 0 ? "1rem 0" : i === intro.paragraphs.length - 1 ? "0 0 2rem" : "0 0 1rem",
                }}
              >
                {p}
              </p>
            ))}
            <Link href="/contact" className="btn-g">
              <span>Plan Your 2027 Yatra</span>
              <span>→</span>
            </Link>
          </ScrollReveal>

          <ScrollReveal className="fr">
            <p
              style={{
                fontSize: ".64rem",
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.38)",
                marginBottom: "1rem",
              }}
            >
              Select a Dham to explore ↓
            </p>
            <div className="cd-dhams">
              {dhams.map((d, i) => (
                <div
                  key={i}
                  className={`dham ${selectedDham === i ? "sel" : ""}`}
                  onClick={() => handleSelectDham(i)}
                >
                  <div className="dham-num">{String(i + 1).padStart(2, "0")}</div>
                  <div className="dham-name">{d.name}</div>
                  <div className="dham-loc">{d.location}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ DHAM DETAIL ═══ */}
      <div className="dham-detail" ref={dhamDetailRef} id="dham-detail">
        <ScrollReveal>
          <div className="dham-detail-grid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="dham-detail-img"
              src={dham.image}
              alt={dham.name}
              style={{
                opacity: imgFading ? 0 : 1,
                transform: imgFading ? "scale(1.04)" : "scale(1)",
                transition: "opacity .5s ease, transform .6s ease",
              }}
            />
            <div>
              <div className="stag">
                <span className="stagline" style={{ background: "var(--gold)" }}></span>
                <span className="stagtxt" style={{ color: "var(--gold)" }}>
                  {dham.tag}
                </span>
              </div>
              <h2 className="sh wh">
                <em>{dham.name}</em>
              </h2>
              <p
                style={{
                  fontSize: ".82rem",
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginTop: ".35rem",
                }}
              >
                {dham.subtitle}
              </p>
              <p className="sp wh" style={{ margin: "1rem 0 1.4rem" }}>
                {dham.description}
              </p>
              <div style={{ marginBottom: "1.6rem" }}>
                <p
                  style={{
                    fontSize: ".68rem",
                    letterSpacing: ".16em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.45)",
                    marginBottom: ".65rem",
                  }}
                >
                  Highlights of {dham.name}
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "grid",
                    gap: ".45rem",
                    color: "rgba(255,255,255,.85)",
                    fontSize: ".9rem",
                  }}
                >
                  {dham.highlights.map((h, idx) => (
                    <li key={idx} style={{ display: "flex", gap: ".55rem", alignItems: "flex-start" }}>
                      <span style={{ color: "var(--gold)" }}>✦</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="dham-facts">
                <div className="df">
                  <div className="df-lbl">Altitude</div>
                  <div className="df-val">{dham.facts.altitude}</div>
                </div>
                <div className="df">
                  <div className="df-lbl">District</div>
                  <div className="df-val">{dham.facts.district}</div>
                </div>
                <div className="df">
                  <div className="df-lbl">Best Season</div>
                  <div className="df-val">{dham.facts.season}</div>
                </div>
                <div className="df">
                  <div className="df-lbl">Access</div>
                  <div className="df-val">{dham.facts.trek}</div>
                </div>
              </div>
              <div style={{ marginTop: "2rem" }}>
                <Link href="/contact" className="btn-g">
                  <span>Book This Dham</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* ═══ ROUTE MAP & 10-DAY ITINERARY ═══ */}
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
                <span className="stagtxt">{routeMap.tagline}</span>
              </div>
              <h2 className="sh" dangerouslySetInnerHTML={{ __html: routeMap.heading }} />
              <p className="sp" style={{ margin: "1rem 0 1.4rem" }}>
                {routeMap.description}
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                  gap: ".65rem",
                  marginBottom: "1.2rem",
                }}
              >
                {routeMap.stops.map((stop, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: ".6rem",
                      padding: ".55rem .8rem",
                      borderRadius: "8px",
                      border: "1px solid rgba(201,168,76,.35)",
                      background: "rgba(201,168,76,.07)",
                      fontSize: ".85rem",
                      fontWeight: 500,
                    }}
                  >
                    <span
                      style={{
                        fontSize: ".7rem",
                        fontWeight: 700,
                        color: "var(--gold-d)",
                        minWidth: "1.3rem",
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{stop}</span>
                  </div>
                ))}
              </div>
              <p className="sp" style={{ opacity: 0.78, fontSize: ".88rem" }}>
                {routeMap.note}
              </p>
            </div>

            <div style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,.12)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={routeMap.image}
                alt="Himalayan Char Dham Yatra Route"
                style={{ width: "100%", height: "380px", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div
            style={{
              marginTop: "5rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "2.5rem",
              alignItems: "start",
            }}
          >
            <div>
              <div className="stag">
                <span className="stagline"></span>
                <span className="stagtxt">{itinerary.tagline}</span>
              </div>
              <h2 className="sh" dangerouslySetInnerHTML={{ __html: itinerary.heading }} />
              <p className="sp" style={{ margin: "1rem 0 1.6rem" }}>
                {itinerary.description}
              </p>
              <div style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,.1)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={itinerary.image}
                  alt="Char Dham 10-Day Pilgrimage"
                  style={{ width: "100%", height: "280px", objectFit: "cover", display: "block" }}
                />
              </div>
              <p className="sp" style={{ marginTop: "1.2rem", fontSize: ".86rem", opacity: 0.78 }}>
                {itinerary.importantNote}
              </p>
            </div>

            <div style={{ display: "grid", gap: ".6rem" }}>
              {itinerary.days.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "92px 1fr",
                    gap: ".9rem",
                    padding: ".85rem 1.1rem",
                    border: "1px solid rgba(0,0,0,.08)",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,.78)",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: ".78rem",
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "var(--gold-d)",
                    }}
                  >
                    {item.day}
                  </span>
                  <span style={{ fontSize: ".92rem" }}>{item.plan}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ TAXI SERVICES & FLEET ═══ */}
      <section className="cd-include">
        <ScrollReveal>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
            <div className="stag" style={{ justifyContent: "center" }}>
              <span className="stagline" style={{ background: "var(--gold)" }}></span>
              <span className="stagtxt" style={{ color: "var(--gold)" }}>
                {taxiServices.tagline}
              </span>
            </div>
            <h2
              className="sh wh"
              style={{ textAlign: "center" }}
              dangerouslySetInnerHTML={{ __html: taxiServices.heading }}
            />
            <p className="sp wh" style={{ textAlign: "center", marginTop: "1rem" }}>
              {taxiServices.description}
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "1.5rem",
              marginTop: "2.8rem",
            }}
          >
            {taxiServices.vehicles.map((v, i) => (
              <div
                className="pkg"
                key={i}
                style={{
                  flex: "1 1 290px",
                  maxWidth: "360px",
                  background: "rgba(255,255,255,.04)",
                  border: "1px solid rgba(255,255,255,.1)",
                }}
              >
                <div className="pkg-img-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="pkg-img" src={v.image} alt={v.name} />
                </div>
                <div className="pkg-body">
                  <span
                    className="pkg-tag"
                    style={{ background: "rgba(201,168,76,.18)", color: "var(--gold)" }}
                  >
                    {v.tag}
                  </span>
                  <h3 className="pkg-name" style={{ color: "#fff" }}>
                    {v.name}
                  </h3>
                  <p className="pkg-desc" style={{ color: "rgba(255,255,255,.72)" }}>
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ BEST TIME & THINGS TO KNOW ═══ */}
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
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                  gap: ".75rem",
                  marginTop: "1.5rem",
                }}
              >
                {bestTime.seasons.map((s, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: ".9rem",
                      borderRadius: "8px",
                      border: "1px solid rgba(201,168,76,.35)",
                      background: "rgba(201,168,76,.07)",
                    }}
                  >
                    <div style={{ fontSize: ".72rem", fontWeight: 700, color: "var(--gold-d)", letterSpacing: ".08em", textTransform: "uppercase" }}>
                      {s.period}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: ".95rem", margin: ".2rem 0" }}>
                      {s.label}
                    </div>
                    <div style={{ fontSize: ".82rem", opacity: 0.78 }}>{s.note}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,.12)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={bestTime.image}
                alt="Best Time to Visit Char Dham 2027"
                style={{ width: "100%", height: "420px", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div style={{ marginTop: "5rem" }}>
            <div className="stag">
              <span className="stagline"></span>
              <span className="stagtxt">{thingsToKnow.tagline}</span>
            </div>
            <h2 className="sh" dangerouslySetInnerHTML={{ __html: thingsToKnow.heading }} />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "1.25rem",
                marginTop: "2.2rem",
              }}
            >
              {thingsToKnow.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    flex: "1 1 250px",
                    maxWidth: "320px",
                    padding: "1.5rem",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,.78)",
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
                    <PrepIcon name={item.key} />
                  </div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: ".45rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: ".88rem", opacity: 0.78, lineHeight: 1.55 }}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ WHY CHOOSE & CTA ═══ */}
      <section className="cd-include">
        <ScrollReveal>
          <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
            <div className="stag" style={{ justifyContent: "center" }}>
              <span className="stagline" style={{ background: "var(--gold)" }}></span>
              <span className="stagtxt" style={{ color: "var(--gold)" }}>
                {whyChoose.tagline}
              </span>
            </div>
            <h2
              className="sh wh"
              style={{ textAlign: "center" }}
              dangerouslySetInnerHTML={{ __html: whyChoose.heading }}
            />
            <p className="sp wh" style={{ textAlign: "center", maxWidth: 640, margin: "1rem auto 2.4rem" }}>
              {whyChoose.description}
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "1rem",
                textAlign: "left",
              }}
            >
              {whyChoose.points.map((pt, i) => (
                <div
                  key={i}
                  style={{
                    flex: "1 1 250px",
                    maxWidth: "280px",
                    padding: "1.1rem 1.25rem",
                    border: "1px solid rgba(255,255,255,.12)",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,.04)",
                    display: "flex",
                    gap: ".65rem",
                    alignItems: "flex-start",
                    color: "rgba(255,255,255,.9)",
                    fontSize: ".92rem",
                    lineHeight: 1.45,
                  }}
                >
                  <span style={{ color: "var(--gold)", fontWeight: 700 }}>✓</span>
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div
            style={{
              maxWidth: 700,
              margin: "4.5rem auto 0",
              paddingTop: "4rem",
              borderTop: "1px solid rgba(255,255,255,.12)",
              textAlign: "center",
            }}
          >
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
            <p className="sp wh" style={{ textAlign: "center", margin: "1.1rem auto 1.4rem" }}>
              {cta.description}
            </p>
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
              <span>Get a Personalised Quotation</span>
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
              <span>Helpful guides:</span>
              <Link
                href="/blog/kedarnath-yatra-rules-2027"
                style={{
                  color: "var(--gold)",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                Kedarnath Yatra rules 2027
              </Link>
              <span style={{ opacity: 0.4 }}>·</span>
              <Link
                href="/blog/char-dham-yatra-2027-opening-dates-registration-guide"
                style={{
                  color: "var(--gold)",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                Char Dham Yatra 2027 opening dates &amp; registration
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
