"use client";

import { useState } from "react";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import contactData from "@/data/contactData.json";
import siteData from "@/data/siteData.json";
import EmailObfuscator from "@/components/EmailObfuscator";

export default function ContactClient() {
  const { banner, serviceOptions, offices, faq } = contactData;
  const { phone, email, address, hours, socialLinks, whatsappNumber } = siteData;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    travelDate: "",
    travelers: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, phone number, and email address.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send enquiry.");
      }

      setStatus("success");
      setFeedback("Thank you! Your enquiry has been sent. We will contact you within 24 hours.");
      setForm({
        name: "",
        phone: "",
        email: "",
        service: "",
        travelDate: "",
        travelers: "",
        message: "",
      });
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error ? err.message : "Something went wrong. Please try again or contact us on WhatsApp."
      );
    }
  };

  return (
    <main>
      <PageBanner
        image={banner.image}
        tagline={banner.tagline}
        heading={banner.heading}
        subtitle={banner.subtitle}
      />

      {/* ═══ CONTACT FORM + INFO ═══ */}
      <div className="contact-main">
        <ScrollReveal className="c-left fl">
          <div className="stag">
            <span className="stagline" style={{ background: "var(--gold)" }}></span>
            <span className="stagtxt" style={{ color: "var(--gold)" }}>
              Reach Us
            </span>
          </div>
          <h2 className="sh wh" style={{ marginBottom: ".6rem" }}>
            We&apos;re here to
            <br />
            <em>help you travel</em>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,.48)",
              fontSize: ".9rem",
              lineHeight: "1.75",
              fontWeight: 300,
              maxWidth: 380,
            }}
          >
            Whether you&apos;re planning a Char Dham Yatra, an adventure trek, or
            need a cab — our team is available 7 days a week.
          </p>
          <div className="c-info-items">
            <div className="cii">
              <div className="cii-icon">📞</div>
              <div>
                <div className="cii-lbl">Phone</div>
                <div className="cii-val">{phone.join(" / ")}</div>
              </div>
            </div>
            <div className="cii">
              <div className="cii-icon">✉️</div>
              <div>
                <div className="cii-lbl">Email</div>
                <div className="cii-val">
                  <EmailObfuscator email={email} />
                </div>
              </div>
            </div>
            <div className="cii">
              <div className="cii-icon">📍</div>
              <div>
                <div className="cii-lbl">Address</div>
                <div className="cii-val">{address}</div>
              </div>
            </div>
            <div className="cii">
              <div className="cii-icon">🕐</div>
              <div>
                <div className="cii-lbl">Hours</div>
                <div className="cii-val">{hours}</div>
              </div>
            </div>
          </div>
          <div className="c-social">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                className="csoc"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal className="c-right fr">
          <div className="stag">
            <span className="stagline"></span>
            <span className="stagtxt">Send a Message</span>
          </div>
          <h2 className="sh" style={{ fontSize: "2rem" }}>
            Book or <em>Enquire</em>
          </h2>
          <form className="fform" onSubmit={handleSubmit}>
            <div className="frow">
              <input
                className="fi"
                type="text"
                placeholder="Your Full Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                className="fi"
                type="tel"
                placeholder="Phone Number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>
            <input
              className="fi"
              type="email"
              placeholder="Email Address *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <select
              className="fsel"
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
            >
              <option value="" disabled>
                Select Service
              </option>
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <div className="frow">
              <input
                className="fi"
                type="text"
                placeholder="Travel Date (approx.)"
                value={form.travelDate}
                onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
              />
              <input
                className="fi"
                type="number"
                placeholder="No. of Travelers"
                value={form.travelers}
                onChange={(e) => setForm({ ...form, travelers: e.target.value })}
              />
            </div>
            <textarea
              className="fta"
              placeholder="Tell us about your trip..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            ></textarea>
            {feedback && (
              <p
                style={{
                  fontSize: ".88rem",
                  padding: ".75rem 1rem",
                  borderRadius: "6px",
                  background:
                    status === "success"
                      ? "rgba(22, 163, 74, 0.12)"
                      : "rgba(220, 38, 38, 0.12)",
                  color: status === "success" ? "#166534" : "#991b1b",
                  margin: 0,
                }}
              >
                {feedback}
              </p>
            )}
            <button className="fsub" type="submit" disabled={status === "submitting"}>
              <span>{status === "submitting" ? "Sending..." : "Send Enquiry"}</span>
            </button>
            <a
              href={`https://api.whatsapp.com/send/?phone=${whatsappNumber}&text=Hello%2C+I+would+like+to+book+a+package!`}
              target="_blank"
              rel="noopener noreferrer"
              className="fwa"
            >
              <span>💬 Chat on WhatsApp Instead</span>
            </a>
          </form>
        </ScrollReveal>
      </div>

      {/* ═══ OFFICES ═══ */}
      <section className="offices">
        <ScrollReveal>
          <div className="stag">
            <span className="stagline"></span>
            <span className="stagtxt">{offices.tagline}</span>
          </div>
          <h2
            className="sh"
            dangerouslySetInnerHTML={{ __html: offices.heading }}
          />
        </ScrollReveal>
        <ScrollReveal>
          <div className="offices-grid">
            {offices.items.map((ofc, i) => (
              <div className="ofc" key={i}>
                <div className="ofc-city">{ofc.city}</div>
                <div className="ofc-type">{ofc.type}</div>
                <p className="ofc-detail">{ofc.detail}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ FAQ ═══ */}
      <section style={{ background: "var(--forest)", padding: "7rem 4rem" }}>
        <ScrollReveal>
          <div className="stag">
            <span className="stagline" style={{ background: "var(--gold)" }}></span>
            <span className="stagtxt" style={{ color: "var(--gold)" }}>
              {faq.tagline}
            </span>
          </div>
          <h2
            className="sh wh"
            style={{ marginBottom: "3rem" }}
            dangerouslySetInnerHTML={{ __html: faq.heading }}
          />
        </ScrollReveal>
        <ScrollReveal>
          <div className="faq-grid">
            {faq.items.map((item, i) => (
              <div className="faq-item" key={i}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
