import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import taxiData from "@/data/taxiData.json";

export const metadata: Metadata = {
  title: "Taxi Service in Dehradun | Cab Booking & Rental Deals",
  description:
    "Best taxi service in Dehradun for local & outstation trips, airport pickup & Char Dham Yatra. Affordable Sedan, Innova Crysta & Tempo rentals. Book now!",
  keywords: [
    "Taxi service in Dehradun",
    "Dehradun cab booking",
    "Dehradun to Mussoorie taxi fare",
    "Dehradun to Rishikesh cab service",
    "Dehradun to Haridwar taxi rental",
    "Dehradun Jolly Grant Airport taxi",
    "Char Dham Yatra cab service Dehradun",
    "Innova Crysta booking Dehradun",
    "Tempo Traveller rental Dehradun",
    "Best cab service in Dehradun",
    "Outstation taxi Dehradun",
  ],
  alternates: {
    canonical: "/taxi-services-in-dehradun",
  },
  openGraph: {
    title: "Taxi Service in Dehradun | Best Cab Rental Deals - Musafir Trails",
    description:
      "Book reliable sedan, Innova Crysta, and Tempo Traveller taxis in Dehradun for Char Dham Yatra, airport transfer, Mussoorie, and Rishikesh.",
    url: "https://www.themusafirtrails.com/taxi-services-in-dehradun",
    siteName: "The Musafir Trails",
  },
};

export default function TaxiPage() {
  const { banner, fleet, routes, howItWorks } = taxiData;

  return (
    <main>
      <PageBanner
        image={banner.image}
        tagline={banner.tagline}
        heading={banner.heading}
        subtitle={banner.subtitle}
      />

      {/* ═══ FLEET ═══ */}
      <section className="taxi-fleet">
        <ScrollReveal>
          <div className="stag">
            <span className="stagline"></span>
            <span className="stagtxt">{fleet.tagline}</span>
          </div>
          <h2 className="sh" dangerouslySetInnerHTML={{ __html: fleet.heading }} />
          <p className="sp">{fleet.description}</p>
        </ScrollReveal>
        <div className="fleet-grid">
          {fleet.vehicles.map((car, i) => (
            <ScrollReveal key={car.name} className={`fu${i % 3 === 1 ? "2" : i % 3 === 2 ? "3" : ""}`}>
              <div className="fcar">
                <div className="fcar-img-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="fcar-img"
                    src={car.image}
                    alt={car.name}
                    style={{ objectPosition: (car as { objectPosition?: string }).objectPosition || "center" }}
                  />
                </div>
                <div className="fcar-body">
                  <h3 className="fcar-name">{car.name}</h3>
                  <div className="fcar-type">{car.type}</div>
                  <div className="fcar-specs">
                    {car.specs.map((spec, j) => (
                      <div className="fcar-spec" key={j}>
                        {spec}
                      </div>
                    ))}
                  </div>
                  <div className="fcar-price">{car.price}</div>
                  <Link
                    href="/contact"
                    className="btn-g"
                    style={{ fontSize: ".74rem", padding: ".75rem 1.5rem" }}
                  >
                    <span>Book This Car</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
          {/* Custom vehicle card */}
          <ScrollReveal>
            <div className="fcar fcar-custom">
              <div style={{ fontSize: "2.8rem", marginBottom: "1.2rem" }}>🚐</div>
              <h3>Need a custom vehicle?</h3>
              <p>
                We also arrange buses, luxury SUVs, and specialty vehicles for
                specific high-altitude routes.
              </p>
              <Link
                href="/contact"
                className="btn-g"
                style={{ fontSize: ".74rem", padding: ".75rem 1.5rem" }}
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ ROUTES ═══ */}
      <section className="taxi-routes">
        <ScrollReveal>
          <div className="stag">
            <span className="stagline" style={{ background: "var(--gold)" }}></span>
            <span className="stagtxt" style={{ color: "var(--gold)" }}>
              {routes.tagline}
            </span>
          </div>
          <h2 className="sh wh" dangerouslySetInnerHTML={{ __html: routes.heading }} />
        </ScrollReveal>
        <ScrollReveal>
          <div className="route-grid">
            {routes.items.map((route, i) => (
              <div className="rcard" key={i}>
                <div className="rcard-route">
                  {route.from} → {route.to}
                </div>
                <div className="rcard-km">{route.distance}</div>
                <div className="rcard-price">{route.price}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="taxi-how">
        <ScrollReveal>
          <div style={{ textAlign: "center" }}>
            <div className="stag" style={{ justifyContent: "center" }}>
              <span className="stagline"></span>
              <span className="stagtxt">{howItWorks.tagline}</span>
            </div>
            <h2
              className="sh"
              style={{ textAlign: "center" }}
              dangerouslySetInnerHTML={{ __html: howItWorks.heading }}
            />
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="how-steps">
            {howItWorks.steps.map((step) => (
              <div className="step" key={step.number}>
                <div className="step-num">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-text">{step.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
        <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <Link href="/contact" className="btn-g">
            <span>Book a Taxi Now</span>
            <span>→</span>
          </Link>
        </div>

        {/* ═══ FARE GUIDE, FAQS & BLOG LINK ═══ */}
        <ScrollReveal>
          <div
            style={{
              maxWidth: "880px",
              margin: "4.5rem auto 0",
              paddingTop: "3.5rem",
              borderTop: "1px solid rgba(15,28,20,.1)",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                fontSize: "1.6rem",
                color: "var(--forest)",
                marginBottom: "1rem",
              }}
            >
              Fare Basis &amp; Route Guide
            </h3>
            <p
              style={{
                fontSize: ".95rem",
                lineHeight: "1.7",
                color: "var(--muted)",
                marginBottom: "1.2rem",
              }}
            >
              Outstation fares depend on vehicle type, total kilometres, travel season, and whether you book a one-way drop, round trip, or multi-day hill journey such as Char Dham Yatra or Kedarnath. Toll charges, parking, state taxes, night charges, and driver allowance are confirmed clearly in writing on WhatsApp before your trip begins. For a full route table, vehicle comparison, and booking checklist, read our{" "}
              <Link
                href="/blog/taxi-service-dehradun-haridwar-rishikesh"
                style={{
                  color: "var(--gold-d)",
                  fontWeight: 600,
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                Dehradun–Haridwar–Rishikesh taxi
              </Link>{" "}
              guide.
            </p>
            <div style={{ display: "grid", gap: "1rem", marginTop: "1.5rem" }}>
              <div>
                <h4 style={{ fontSize: "1rem", color: "var(--forest)", marginBottom: ".25rem" }}>
                  Do you offer Jolly Grant Airport and railway station pickups?
                </h4>
                <p style={{ fontSize: ".92rem", color: "var(--muted)", lineHeight: "1.6" }}>
                  Yes. We provide pre-booked pickups and drops at Jolly Grant Airport, Dehradun Railway Station, Haridwar, and Rishikesh for local and outstation routes including Mussoorie, Delhi, and the Garhwal Himalayas.
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: "1rem", color: "var(--forest)", marginBottom: ".25rem" }}>
                  Which vehicle is best for hill trips with family?
                </h4>
                <p style={{ fontSize: ".92rem", color: "var(--muted)", lineHeight: "1.6" }}>
                  Sedans like Swift Dzire suit couples and light airport transfers. For families with luggage on mountain roads, an SUV such as Innova Crysta or Ertiga offers extra comfort, while 12-to-17 seater Tempo Travellers suit larger groups.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
