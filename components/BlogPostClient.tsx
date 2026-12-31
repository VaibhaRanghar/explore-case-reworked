"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";

const linkStyle = {
  color: "inherit",
  textDecoration: "underline",
  textDecorationColor: "var(--gold)",
  textUnderlineOffset: "3px",
  fontWeight: 600,
} as const;

function renderLinkedText(text: string, linkToWedding: boolean) {
  // Parse explicit Markdown links: [label](url)
  const mdRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g;
  if (mdRegex.test(text)) {
    mdRegex.lastIndex = 0;
    const nodes: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let key = 0;
    while ((match = mdRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(<Fragment key={key++}>{text.slice(lastIndex, match.index)}</Fragment>);
      }
      const label = match[1];
      const rawUrl = match[2];
      const internalPath = rawUrl.startsWith("https://www.themusafirtrails.com")
        ? rawUrl.replace("https://www.themusafirtrails.com", "") || "/"
        : rawUrl.startsWith("/")
        ? rawUrl
        : null;

      if (internalPath) {
        nodes.push(
          <Link key={key++} href={internalPath} style={linkStyle}>
            {label}
          </Link>
        );
      } else {
        nodes.push(
          <a key={key++} href={rawUrl} target="_blank" rel="noopener noreferrer" style={linkStyle}>
            {label}
          </a>
        );
      }
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < text.length) {
      nodes.push(<Fragment key={key++}>{text.slice(lastIndex)}</Fragment>);
    }
    return nodes;
  }

  if (!linkToWedding) return text;
  const regex =
    /(Triyuginarayan destination wedding|destination wedding at Triyuginarayan Temple|Triyuginarayan Temple wedding|Triyuginarayan wedding)/gi;
  if (!regex.test(text)) return text;
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <Link key={idx} href="/triyuginarayan-destination-wedding-planner-uttarakhand" style={linkStyle}>
        {part}
      </Link>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

export type BlogBlock =
  | {
      type: "text";
      theme?: "dark" | "light";
      kicker?: string;
      heading: string;
      paragraphs: string[];
      bullets?: string[];
      closingParagraphs?: string[];
      image?: { src: string; alt: string; caption?: string };
      imageSide?: "left" | "right";
      layout?: "split" | "wide";
      cta?: { label: string; href: string };
    }
  | {
      type: "timeline";
      theme?: "dark" | "light";
      kicker?: string;
      heading: string;
      intro?: string;
      layout?: "list" | "grid";
      items: { label: string; text: string; bullets?: string[] }[];
      note?: string;
      subSection?: { heading: string; paragraphs: string[] };
    }
  | {
      type: "table";
      theme?: "dark" | "light";
      kicker?: string;
      heading: string;
      intro?: string;
      headers: string[];
      rows: string[][];
      paragraphs?: string[];
      image?: { src: string; alt: string; caption?: string };
      cta?: { label: string; href: string };
    }
  | {
      type: "cards";
      theme?: "dark" | "light";
      kicker?: string;
      heading: string;
      intro?: string;
      items: { label: string; detail: string }[];
      closing?: string;
      ctas?: { label: string; href: string }[];
      subSection?: { heading: string; paragraphs: string[] };
    }
  | {
      type: "cta";
      theme?: "dark" | "light";
      heading: string;
      text: string;
      cta: { label: string; href: string };
    };

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  category: string;
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  tldr?: string;
  intro: string[];
  blocks: BlogBlock[];
  faqs?: { question: string; answer: string }[];
}

export default function BlogPostClient({ post }: { post: BlogPost }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isTriyuginarayan = post.slug.includes("triyuginarayan");

  return (
    <main>
      <PageBanner
        image={post.image}
        tagline={`${post.category} · ${post.readTime}`}
        heading={post.title}
        subtitle={post.publishedAt}
      />

      {/* ═══ TL;DR & INTRO ═══ */}
      <section className="cd-pkgs">
        <ScrollReveal>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <div style={{ marginBottom: "1.5rem" }}>
              <Link
                href="/blog"
                style={{
                  fontSize: ".78rem",
                  fontWeight: 600,
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  color: "var(--gold-d)",
                  textDecoration: "none",
                }}
              >
                ← Back to All Guides
              </Link>
            </div>

            <div style={{ display: "grid", gap: "1rem" }}>
              {post.intro.map((p, i) => (
                <p key={i} className="sp" style={{ maxWidth: "100%" }}>
                  {renderLinkedText(p, isTriyuginarayan)}
                </p>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ DYNAMIC CONTENT BLOCKS ═══ */}
      {post.blocks.map((block, idx) => {
        const isDark = block.theme === "dark";
        const prevBlock = idx > 0 ? post.blocks[idx - 1] : null;
        const sameThemeAsPrev = prevBlock ? (prevBlock.theme === "dark") === isDark : !isDark;
        const sectionClass = isDark ? "cd-include" : "cd-pkgs";

        return (
          <section
            key={idx}
            id={`section-${idx}`}
            className={sectionClass}
            style={sameThemeAsPrev ? { paddingTop: "1rem" } : undefined}
          >
            <ScrollReveal>
              <div style={{ maxWidth: 960, margin: "0 auto" }}>
                {block.type === "text" && (() => {
                  const useWideLayout = block.layout === "wide";

                  const renderFormattedBullet = (b: string) => {
                    const colonIdx = b.indexOf(":");
                    if (colonIdx > 0 && colonIdx <= 28 && !b.slice(0, colonIdx).includes("http")) {
                      const prefix = b.slice(0, colonIdx + 1);
                      const rest = b.slice(colonIdx + 1);
                      return (
                        <>
                          <strong style={{ color: isDark ? "var(--gold)" : "#0f1c14", fontWeight: 600 }}>
                            {prefix}
                          </strong>
                          {renderLinkedText(rest, isTriyuginarayan)}
                        </>
                      );
                    }
                    return renderLinkedText(b, isTriyuginarayan);
                  };

                  const renderClosingItem = (p: string, i: number) => {
                    const isWarning = /^beware of scams:/i.test(p.trim());
                    const isTip = /^tip:/i.test(p.trim());
                    if (isWarning || isTip) {
                      const colonIdx = p.indexOf(":");
                      const label = p.slice(0, colonIdx + 1);
                      const body = p.slice(colonIdx + 1).trim();
                      const accent = isWarning ? "#e07a5f" : "var(--gold)";
                      const bg = isWarning
                        ? isDark
                          ? "rgba(224,122,95,.1)"
                          : "rgba(224,122,95,.08)"
                        : isDark
                        ? "rgba(201,168,76,.1)"
                        : "rgba(201,168,76,.1)";
                      return (
                        <div
                          key={i}
                          style={{
                            padding: "1.2rem 1.4rem",
                            borderRadius: "10px",
                            background: bg,
                            border: isDark
                              ? "1px solid rgba(255,255,255,.08)"
                              : "1px solid rgba(0,0,0,.06)",
                            borderLeft: `4px solid ${accent}`,
                          }}
                        >
                          <div
                            style={{
                              fontSize: ".72rem",
                              fontWeight: 700,
                              letterSpacing: ".12em",
                              textTransform: "uppercase",
                              color: accent,
                              marginBottom: ".35rem",
                            }}
                          >
                            {label.replace(/:$/, "")}
                          </div>
                          <p
                            style={{
                              margin: 0,
                              fontSize: ".94rem",
                              lineHeight: 1.65,
                              color: isDark ? "rgba(255,255,255,.9)" : "#2b362f",
                            }}
                          >
                            {renderLinkedText(body, isTriyuginarayan)}
                          </p>
                        </div>
                      );
                    }
                    return (
                      <p key={i} className={`sp ${isDark ? "wh" : ""}`} style={{ maxWidth: "100%" }}>
                        {renderLinkedText(p, isTriyuginarayan)}
                      </p>
                    );
                  };

                  const headingEl = (
                    <>
                      {block.kicker && (
                        <div className="stag">
                          <span
                            className="stagline"
                            style={isDark ? { background: "var(--gold)" } : undefined}
                          ></span>
                          <span className="stagtxt" style={isDark ? { color: "var(--gold)" } : undefined}>
                            {block.kicker}
                          </span>
                        </div>
                      )}
                      <h2 className={`sh ${isDark ? "wh" : ""}`}>
                        {renderLinkedText(block.heading, isTriyuginarayan)}
                      </h2>
                    </>
                  );

                  const figureEl = block.image ? (
                    <figure
                      style={{
                        margin: 0,
                        order: useWideLayout ? undefined : block.imageSide === "left" ? 1 : 2,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={block.image.src}
                        alt={block.image.alt}
                        style={{
                          width: "100%",
                          height: useWideLayout ? "360px" : "380px",
                          objectFit: "cover",
                          borderRadius: "12px",
                          boxShadow: "0 18px 42px rgba(0,0,0,.16)",
                          display: "block",
                        }}
                      />
                      {block.image.caption && (
                        <figcaption
                          style={{
                            marginTop: ".6rem",
                            fontSize: ".82rem",
                            color: isDark ? "rgba(255,255,255,.65)" : "#6b7280",
                          }}
                        >
                          {block.image.caption}
                        </figcaption>
                      )}
                    </figure>
                  ) : null;

                  if (useWideLayout) {
                    return (
                      <div style={{ display: "grid", gap: "1.8rem" }}>
                        <div>
                          {headingEl}
                          {block.paragraphs.length > 0 && (
                            <div style={{ display: "grid", gap: ".75rem", marginTop: "1rem" }}>
                              {block.paragraphs.map((p, i) => (
                                <p key={i} className={`sp ${isDark ? "wh" : ""}`} style={{ maxWidth: "100%" }}>
                                  {renderLinkedText(p, isTriyuginarayan)}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>

                        {figureEl}

                        {block.bullets && block.bullets.length > 0 && (
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
                              gap: "1rem",
                            }}
                          >
                            {block.bullets.map((b, i) => (
                              <div
                                key={i}
                                style={{
                                  display: "flex",
                                  gap: ".75rem",
                                  alignItems: "flex-start",
                                  padding: "1.1rem 1.25rem",
                                  borderRadius: "10px",
                                  border: isDark
                                    ? "1px solid rgba(255,255,255,.1)"
                                    : "1px solid rgba(0,0,0,.08)",
                                  background: isDark
                                    ? "rgba(255,255,255,.04)"
                                    : "rgba(255,255,255,.88)",
                                  fontSize: ".93rem",
                                  lineHeight: 1.6,
                                  color: isDark ? "rgba(255,255,255,.9)" : "#2b362f",
                                }}
                              >
                                <span
                                  style={{
                                    color: isDark ? "var(--gold)" : "var(--gold-d)",
                                    fontWeight: 700,
                                    fontSize: ".85rem",
                                    lineHeight: 1.5,
                                    flexShrink: 0,
                                  }}
                                >
                                  ✦
                                </span>
                                <span>{renderFormattedBullet(b)}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {block.closingParagraphs && block.closingParagraphs.length > 0 && (
                          <div style={{ display: "grid", gap: "1rem" }}>
                            {block.closingParagraphs.map(renderClosingItem)}
                          </div>
                        )}

                        {block.cta && (
                          <div>
                            <Link href={block.cta.href} className="btn-g" style={{ width: "fit-content" }}>
                              <span>{block.cta.label}</span>
                              <span>→</span>
                            </Link>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div
                      style={
                        block.image
                          ? {
                              display: "grid",
                              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                              gap: "2.6rem",
                              alignItems: "center",
                            }
                          : undefined
                      }
                    >
                      <div style={{ order: block.imageSide === "left" ? 2 : 1 }}>
                        {headingEl}
                        {block.paragraphs.length > 0 && (
                          <div style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
                            {block.paragraphs.map((p, i) => (
                              <p key={i} className={`sp ${isDark ? "wh" : ""}`} style={{ maxWidth: "100%" }}>
                                {renderLinkedText(p, isTriyuginarayan)}
                              </p>
                            ))}
                          </div>
                        )}
                        {block.bullets && block.bullets.length > 0 && (
                          <ul
                            style={{
                              listStyle: "none",
                              padding: 0,
                              margin: "1.25rem 0",
                              display: "grid",
                              gap: ".65rem",
                            }}
                          >
                            {block.bullets.map((b, i) => (
                              <li
                                key={i}
                                style={{
                                  display: "flex",
                                  gap: ".6rem",
                                  alignItems: "flex-start",
                                  fontSize: ".95rem",
                                  lineHeight: 1.6,
                                  color: isDark ? "rgba(255,255,255,.9)" : "#2b362f",
                                }}
                              >
                                <span style={{ color: isDark ? "var(--gold)" : "var(--gold-d)", fontWeight: 700 }}>
                                  ✦
                                </span>
                                <span>{renderFormattedBullet(b)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {block.closingParagraphs && block.closingParagraphs.length > 0 && (
                          <div style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
                            {block.closingParagraphs.map(renderClosingItem)}
                          </div>
                        )}
                        {block.cta && (
                          <div style={{ marginTop: "1.6rem" }}>
                            <Link href={block.cta.href} className="btn-g" style={{ width: "fit-content" }}>
                              <span>{block.cta.label}</span>
                              <span>→</span>
                            </Link>
                          </div>
                        )}
                      </div>
                      {figureEl}
                    </div>
                  );
                })()}

                {block.type === "timeline" && (
                  <>
                    {block.kicker && (
                      <div className="stag">
                        <span
                          className="stagline"
                          style={isDark ? { background: "var(--gold)" } : undefined}
                        ></span>
                        <span className="stagtxt" style={isDark ? { color: "var(--gold)" } : undefined}>
                          {block.kicker}
                        </span>
                      </div>
                    )}
                    <h2 className={`sh ${isDark ? "wh" : ""}`}>{block.heading}</h2>
                    {block.intro && (
                      <p className={`sp ${isDark ? "wh" : ""}`} style={{ maxWidth: "100%", margin: "1rem 0 2rem" }}>
                        {renderLinkedText(block.intro, isTriyuginarayan)}
                      </p>
                    )}
                    <div
                      style={
                        block.layout === "grid"
                          ? {
                              display: "grid",
                              gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
                              gap: "1rem",
                            }
                          : { display: "grid", gap: ".65rem" }
                      }
                    >
                      {block.items.map((d, i) => (
                        <div
                          key={i}
                          style={
                            block.layout === "grid"
                              ? {
                                  padding: "1.35rem",
                                  borderRadius: "10px",
                                  border: isDark ? "1px solid rgba(255,255,255,.12)" : "1px solid rgba(0,0,0,.08)",
                                  background: isDark ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.85)",
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: ".45rem",
                                }
                              : {
                                  display: "grid",
                                  gridTemplateColumns: "96px 1fr",
                                  gap: "1rem",
                                  padding: ".9rem 1.2rem",
                                  borderRadius: "8px",
                                  border: isDark ? "1px solid rgba(255,255,255,.1)" : "1px solid rgba(0,0,0,.08)",
                                  background: isDark ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.82)",
                                  alignItems: "center",
                                }
                          }
                        >
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: ".78rem",
                              letterSpacing: ".1em",
                              textTransform: "uppercase",
                              color: isDark ? "var(--gold)" : "var(--gold-d)",
                            }}
                          >
                            {d.label}
                          </span>
                          <div>
                            <span style={{ color: isDark ? "rgba(255,255,255,.95)" : "#0f1c14", fontSize: ".98rem", fontWeight: d.bullets ? 600 : 400 }}>
                              {d.text}
                            </span>
                            {d.bullets && d.bullets.length > 0 && (
                              <ul
                                style={{
                                  listStyle: "none",
                                  padding: 0,
                                  margin: ".65rem 0 0",
                                  display: "grid",
                                  gap: ".4rem",
                                }}
                              >
                                {d.bullets.map((b, bIdx) => (
                                  <li
                                    key={bIdx}
                                    style={{
                                      display: "flex",
                                      gap: ".5rem",
                                      alignItems: "flex-start",
                                      fontSize: ".9rem",
                                      lineHeight: 1.55,
                                      color: isDark ? "rgba(255,255,255,.84)" : "#3b463f",
                                    }}
                                  >
                                    <span style={{ color: isDark ? "var(--gold)" : "var(--gold-d)" }}>•</span>
                                    <span>{renderLinkedText(b, isTriyuginarayan)}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    {block.note && (
                      <p className={`sp ${isDark ? "wh" : ""}`} style={{ maxWidth: "100%", marginTop: "1.4rem", opacity: 0.85 }}>
                        {renderLinkedText(block.note, isTriyuginarayan)}
                      </p>
                    )}
                    {block.subSection && (
                      <div
                        style={{
                          marginTop: "3.2rem",
                          paddingTop: "2.5rem",
                          borderTop: isDark ? "1px solid rgba(255,255,255,.12)" : "1px solid rgba(0,0,0,.08)",
                        }}
                      >
                        <h3 className={`sh ${isDark ? "wh" : ""}`} style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)" }}>
                          {block.subSection.heading}
                        </h3>
                        <div style={{ display: "grid", gap: ".9rem", marginTop: "1rem" }}>
                          {block.subSection.paragraphs.map((p, i) => (
                            <p key={i} className={`sp ${isDark ? "wh" : ""}`} style={{ maxWidth: "100%" }}>
                              {renderLinkedText(p, isTriyuginarayan)}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {block.type === "table" && (
                  <>
                    {block.kicker && (
                      <div className="stag">
                        <span className="stagline"></span>
                        <span className="stagtxt">{block.kicker}</span>
                      </div>
                    )}
                    <h2 className="sh">{block.heading}</h2>
                    {block.intro && (
                      <p className="sp" style={{ maxWidth: "100%", margin: "1rem 0 1.8rem" }}>
                        {block.intro}
                      </p>
                    )}
                    <div
                      style={{
                        overflowX: "auto",
                        borderRadius: "10px",
                        border: "1px solid rgba(0,0,0,.1)",
                        background: "#ffffff",
                        boxShadow: "0 10px 30px rgba(0,0,0,.05)",
                        marginBottom: "1.8rem",
                      }}
                    >
                      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                        <thead>
                          <tr style={{ background: "#0f1c14", color: "var(--gold)" }}>
                            {block.headers.map((h, i) => (
                              <th
                                key={i}
                                style={{
                                  padding: "1rem 1.25rem",
                                  fontSize: ".75rem",
                                  letterSpacing: ".12em",
                                  textTransform: "uppercase",
                                }}
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              style={{
                                borderTop: "1px solid rgba(0,0,0,.07)",
                                background: rIdx % 2 === 1 ? "rgba(201,168,76,.05)" : "#ffffff",
                              }}
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  style={{
                                    padding: ".95rem 1.25rem",
                                    fontWeight: cIdx === 0 || cIdx === row.length - 1 ? 600 : 400,
                                    color:
                                      cIdx === 0
                                        ? "#0f1c14"
                                        : cIdx === row.length - 1
                                        ? "var(--gold-d)"
                                        : "#3b463f",
                                  }}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {block.paragraphs && (
                      <div style={{ display: "grid", gap: ".9rem", marginBottom: "1.8rem" }}>
                        {block.paragraphs.map((p, i) => (
                          <p key={i} className="sp" style={{ maxWidth: "100%" }}>
                            {p}
                          </p>
                        ))}
                      </div>
                    )}
                    {block.image && (
                      <figure style={{ margin: "1.6rem 0 0" }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={block.image.src}
                          alt={block.image.alt}
                          style={{
                            width: "100%",
                            maxHeight: "420px",
                            objectFit: "cover",
                            borderRadius: "10px",
                            display: "block",
                          }}
                        />
                        {block.image.caption && (
                          <figcaption
                            style={{
                              marginTop: ".55rem",
                              fontSize: ".82rem",
                              color: isDark ? "rgba(255,255,255,.65)" : "#6b7280",
                            }}
                          >
                            {block.image.caption}
                          </figcaption>
                        )}
                      </figure>
                    )}
                    {block.cta && (
                      <Link href={block.cta.href} className="btn-g" style={{ width: "fit-content" }}>
                        <span>{block.cta.label}</span>
                        <span>→</span>
                      </Link>
                    )}
                  </>
                )}

                {block.type === "cards" && (
                  <>
                    {block.kicker && (
                      <div className="stag">
                        <span
                          className="stagline"
                          style={isDark ? { background: "var(--gold)" } : undefined}
                        ></span>
                        <span className="stagtxt" style={isDark ? { color: "var(--gold)" } : undefined}>
                          {block.kicker}
                        </span>
                      </div>
                    )}
                    <h2 className={`sh ${isDark ? "wh" : ""}`}>{renderLinkedText(block.heading, isTriyuginarayan)}</h2>
                    {block.intro && (
                      <p className={`sp ${isDark ? "wh" : ""}`} style={{ maxWidth: "100%", margin: "1rem 0 1.8rem" }}>
                        {renderLinkedText(block.intro, isTriyuginarayan)}
                      </p>
                    )}
                    <div
                      style={
                        block.items.length === 4
                          ? {
                              display: "grid",
                              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
                              gap: "1.1rem",
                              marginBottom: "1.5rem",
                            }
                          : {
                              display: "flex",
                              flexWrap: "wrap",
                              justifyContent: "center",
                              gap: "1.15rem",
                              marginBottom: "1.5rem",
                            }
                      }
                    >
                      {block.items.map((item, i) => {
                        const isLong = item.detail.length > 140;
                        return (
                          <div
                            key={i}
                            style={{
                              ...(block.items.length !== 4
                                ? {
                                    flex: isLong ? "1 1 360px" : "1 1 240px",
                                    maxWidth: isLong ? "445px" : "290px",
                                  }
                                : {}),
                              padding: isLong ? "1.5rem 1.6rem" : "1.25rem",
                              borderRadius: "10px",
                              border: isDark ? "1px solid rgba(255,255,255,.12)" : "1px solid rgba(0,0,0,.08)",
                              background: isDark ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.88)",
                            }}
                          >
                            <div
                              style={{
                                fontSize: ".72rem",
                                fontWeight: 700,
                                letterSpacing: ".12em",
                                textTransform: "uppercase",
                                color: isDark ? "var(--gold)" : "var(--gold-d)",
                                marginBottom: ".45rem",
                              }}
                            >
                              {item.label}
                            </div>
                            <p
                              style={{
                                margin: 0,
                                fontSize: ".93rem",
                                color: isDark ? "rgba(255,255,255,.88)" : "#3b463f",
                                lineHeight: 1.6,
                              }}
                            >
                              {renderLinkedText(item.detail, isTriyuginarayan)}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                    {block.closing && (
                      <p className={`sp ${isDark ? "wh" : ""}`} style={{ maxWidth: "100%" }}>
                        {renderLinkedText(block.closing, isTriyuginarayan)}
                      </p>
                    )}
                    {block.ctas && block.ctas.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "1.5rem" }}>
                        {block.ctas.map((c, i) => (
                          <Link key={i} href={c.href} className="btn-g">
                            <span>{c.label}</span>
                            <span>→</span>
                          </Link>
                        ))}
                      </div>
                    )}
                    {block.subSection && (
                      <div
                        style={{
                          marginTop: "3.2rem",
                          paddingTop: "2.5rem",
                          borderTop: isDark ? "1px solid rgba(255,255,255,.12)" : "1px solid rgba(0,0,0,.08)",
                        }}
                      >
                        <h3 className={`sh ${isDark ? "wh" : ""}`} style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)" }}>
                          {block.subSection.heading}
                        </h3>
                        <div style={{ display: "grid", gap: ".9rem", marginTop: "1rem" }}>
                          {block.subSection.paragraphs.map((p, i) => (
                            <p key={i} className={`sp ${isDark ? "wh" : ""}`} style={{ maxWidth: "100%" }}>
                              {renderLinkedText(p, isTriyuginarayan)}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {block.type === "cta" && (
                  <div
                    style={{
                      padding: "2rem",
                      borderRadius: "10px",
                      background: "#0f1c14",
                      color: "#ffffff",
                    }}
                  >
                    <h3 className="sh wh" style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.9rem)" }}>
                      {renderLinkedText(block.heading, isTriyuginarayan)}
                    </h3>
                    <p className="sp wh" style={{ maxWidth: "100%", margin: ".85rem 0 1.5rem" }}>
                      {renderLinkedText(block.text, isTriyuginarayan)}
                    </p>
                    <Link href={block.cta.href} className="btn-g" style={{ width: "fit-content" }}>
                      <span>{block.cta.label}</span>
                      <span>→</span>
                    </Link>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </section>
        );
      })}

      {/* ═══ FAQS (ACCORDIONS) ═══ */}
      {post.faqs && post.faqs.length > 0 && (
        <section id="section-faqs" className="cd-pkgs" style={{ paddingTop: "1rem" }}>
          <ScrollReveal>
            <div style={{ maxWidth: 960, margin: "0 auto" }}>
              <div className="stag">
                <span className="stagline"></span>
                <span className="stagtxt">Frequently Asked Questions</span>
              </div>
              <h2 className="sh" style={{ marginBottom: "1.5rem" }}>
                Quick <em>Answers</em>
              </h2>
              <div style={{ display: "grid", gap: ".85rem" }}>
                {post.faqs.map((faq, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div
                      key={i}
                      style={{
                        borderRadius: "10px",
                        background: "#ffffff",
                        border: isOpen
                          ? "1px solid rgba(201,168,76,.65)"
                          : "1px solid rgba(0,0,0,.08)",
                        overflow: "hidden",
                        transition: "border-color 0.2s ease",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        style={{
                          width: "100%",
                          padding: "1.25rem 1.5rem",
                          background: "transparent",
                          border: "none",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          textAlign: "left",
                          cursor: "pointer",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "1.05rem",
                            fontWeight: 600,
                            color: "#0f1c14",
                          }}
                        >
                          {faq.question}
                        </span>
                        <span
                          style={{
                            fontSize: "1.25rem",
                            fontWeight: 500,
                            color: "var(--gold-d)",
                            flexShrink: 0,
                            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease",
                          }}
                        >
                          +
                        </span>
                      </button>
                      {isOpen && (
                        <div style={{ padding: "0 1.5rem 1.35rem" }}>
                          <p
                            style={{
                              margin: 0,
                              fontSize: ".94rem",
                              color: "#3b463f",
                              lineHeight: 1.65,
                            }}
                          >
                            {renderLinkedText(faq.answer, isTriyuginarayan)}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* ═══ TL;DR SUMMARY AT BOTTOM ═══ */}
      {post.tldr && (
        <section className="cd-pkgs" style={{ paddingTop: 0 }}>
          <ScrollReveal>
            <div style={{ maxWidth: 960, margin: "0 auto" }}>
              <div
                style={{
                  padding: "1.65rem 1.85rem",
                  borderRadius: "10px",
                  background: "#0f1c14",
                  color: "#ffffff",
                  borderLeft: "4px solid var(--gold)",
                }}
              >
                <div
                  style={{
                    fontSize: ".7rem",
                    fontWeight: 700,
                    letterSpacing: ".16em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    marginBottom: ".45rem",
                  }}
                >
                  TL;DR · Key Takeaway
                </div>
                <p style={{ margin: 0, fontSize: "1rem", lineHeight: 1.65, color: "rgba(255,255,255,.92)" }}>
                  {renderLinkedText(post.tldr, isTriyuginarayan)}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* ═══ BOTTOM BOOK NOW & BLOG LINKS ═══ */}
      <section className="cd-pkgs" style={{ paddingTop: 0 }}>
        <ScrollReveal>
          <div
            style={{
              maxWidth: 960,
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              alignItems: "center",
            }}
          >
            <Link
              href={isTriyuginarayan ? "/triyuginarayan-destination-wedding-planner-uttarakhand" : "/contact"}
              className="btn-g"
            >
              <span>Book Now</span>
              <span>→</span>
            </Link>
            <Link
              href="/blog"
              style={{
                padding: ".9rem 1.6rem",
                borderRadius: "2px",
                border: "1px solid rgba(15,28,20,.25)",
                color: "#0f1c14",
                fontSize: ".76rem",
                fontWeight: 600,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              ← Back to All Blogs
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
