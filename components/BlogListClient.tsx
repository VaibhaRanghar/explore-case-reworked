"use client";

import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import blogData from "@/data/blogData.json";

export default function BlogListClient() {
  const { banner, posts } = blogData;

  return (
    <main>
      <PageBanner
        image={banner.image}
        tagline={banner.tagline}
        heading={banner.heading}
        subtitle={banner.subtitle}
      />

      <section className="cd-pkgs">
        <ScrollReveal>
          <div style={{ maxWidth: 1120, margin: "0 auto" }}>
            <div className="stag">
              <span className="stagline"></span>
              <span className="stagtxt">Latest Articles</span>
            </div>
            <h2 className="sh" style={{ marginBottom: "1rem" }}>
              Stories &amp; <em>Travel Guides</em>
            </h2>
            <p className="sp" style={{ maxWidth: 720, marginBottom: "2.5rem" }}>
              Explore practical Uttarakhand travel guides written by our Dehradun-based team — covering Char Dham Yatra 2027 opening dates and registration, Kedarnath Yatra rules, Triyuginarayan temple wedding planning, and Dehradun, Haridwar &amp; Rishikesh taxi routes and rates.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "2rem",
              }}
            >
              {posts.map((post) => (
                <article
                  key={post.slug}
                  style={{
                    background: "#ffffff",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid rgba(0,0,0,.08)",
                    boxShadow: "0 14px 36px rgba(0,0,0,.06)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Link href={`/blog/${post.slug}`} style={{ display: "block" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      style={{
                        width: "100%",
                        height: "260px",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </Link>
                  <div
                    style={{
                      padding: "1.75rem",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      flex: 1,
                      gap: "1.2rem",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          gap: ".75rem",
                          alignItems: "center",
                          fontSize: ".72rem",
                          fontWeight: 700,
                          letterSpacing: ".12em",
                          textTransform: "uppercase",
                          color: "var(--gold-d)",
                          marginBottom: ".65rem",
                        }}
                      >
                        <span>{post.category}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3
                        style={{
                          fontSize: "1.35rem",
                          lineHeight: 1.35,
                          fontWeight: 600,
                          marginBottom: ".75rem",
                          color: "#0f1c14",
                        }}
                      >
                        <Link
                          href={`/blog/${post.slug}`}
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p
                        style={{
                          fontSize: ".94rem",
                          lineHeight: 1.6,
                          color: "#3b463f",
                          margin: 0,
                        }}
                      >
                        {post.tldr}
                      </p>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="btn-g"
                      style={{ width: "fit-content" }}
                    >
                      <span>Read Full Guide</span>
                      <span>→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
