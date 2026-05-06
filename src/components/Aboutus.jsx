import React from "react";


// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  { value: "20+", label: "Years of Excellence" },
  { value: "5,000+", label: "Vehicles Sold" },
  { value: "98%", label: "Customer Satisfaction" },
  { value: "12", label: "Showroom Locations" },
];

const values = [
  {
    icon: "🏆",
    title: "Excellence",
    description:
      "We hold every vehicle and every interaction to the highest standard, ensuring a premium experience from first inquiry to final handover.",
  },
  {
    icon: "🤝",
    title: "Integrity",
    description:
      "Transparent pricing, honest advice, and no hidden fees. At Autoelit, trust is the foundation of every deal we make.",
  },
  {
    icon: "⚡",
    title: "Innovation",
    description:
      "From electric vehicles to cutting-edge financing tools, we stay ahead of the curve so our customers always drive the future.",
  },
  {
    icon: "💎",
    title: "Luxury",
    description:
      "Every detail matters. Our curated collection features only the finest vehicles, meticulously inspected and presented to perfection.",
  },
];

const team = [
  {
    name: "Alexander Reid",
    role: "Founder & CEO",
    initials: "AR",
  },
  {
    name: "Sophia Marchetti",
    role: "Head of Sales",
    initials: "SM",
  },
  {
    name: "James Thornton",
    role: "Chief Experience Officer",
    initials: "JT",
  },
  {
    name: "Natalie Chen",
    role: "Finance Director",
    initials: "NC",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

const AboutUs = () => {
  return (
    <section className="about" id="about">

      {/* ── Hero Banner ── */}
      <div className="about__hero">
        <div className="about__hero-overlay" />
        <div className="about__hero-content">
          <span className="about__eyebrow">Who We Are</span>
          <h1 className="about__hero-title">
            Driving Excellence,<br />
            <span className="about__accent">Defining Luxury.</span>
          </h1>
          <p className="about__hero-subtitle">
            AutoElite is more than a dealership — it is a destination for those
            who demand the extraordinary.
          </p>
        </div>
      </div>

      {/* ── Stats Bar ── */}
      <div className="about__stats">
        {stats.map((stat, i) => (
          <div className="about__stat" key={i}>
            <span className="about__stat-value">{stat.value}</span>
            <span className="about__stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* ── Our Story ── */}
      <div className="about__story container">
        <div className="about__story-text">
          <span className="about__eyebrow">Our Story</span>
          <h2 className="about__section-title">
            Born from a Passion <br />
            <span className="about__accent">for the Road</span>
          </h2>
          <p>
            Founded in 2004, AutoElite began as a single showroom with a simple
            belief: every driver deserves a vehicle that matches their ambition.
            Over two decades, we have grown into one of the region's most
            respected premium automotive groups, representing the world's most
            coveted marques.
          </p>
          <p>
            Our journey has been defined not by the number of cars we sell, but
            by the relationships we build. From the moment you step into an
            AutoElite showroom, you are welcomed into a community that shares
            your passion for engineering, design, and the open road.
          </p>
          <a href="#contact" className="about__cta">
            Get in Touch
          </a>
        </div>
        <div className="about__story-visual">
          <div className="about__story-card">
            <div className="about__story-card-inner">
              <span className="about__story-year">Est. 2004</span>
              <p className="about__story-quote">
                "We don't just sell cars — we deliver dreams on four wheels."
              </p>
              <span className="about__story-author">— Alexander Reid, Founder</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Core Values ── */}
      <div className="about__values">
        <div className="container">
          <span className="about__eyebrow about__eyebrow--center">What We Stand For</span>
          <h2 className="about__section-title about__section-title--center">
            Our Core <span className="about__accent">Values</span>
          </h2>
          <div className="about__values-grid">
            {values.map((v, i) => (
              <div className="about__value-card" key={i}>
                <span className="about__value-icon">{v.icon}</span>
                <h3 className="about__value-title">{v.title}</h3>
                <p className="about__value-desc">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Why Choose Us ── */}
      <div className="about__why container">
        <span className="about__eyebrow">Why Autoelite</span>
        <h2 className="about__section-title">
          The Autoelite <span className="about__accent">Difference</span>
        </h2>
        <div className="about__why-list">
          {[
            {
              num: "01",
              title: "Curated Inventory",
              desc: "Every vehicle in our collection is hand-selected and rigorously inspected to meet our elite standards.",
            },
            {
              num: "02",
              title: "Tailored Financing",
              desc: "Our finance specialists craft bespoke packages that fit your lifestyle, not the other way around.",
            },
            {
              num: "03",
              title: "Concierge Service",
              desc: "From test drives to delivery, your dedicated advisor is with you at every step of the journey.",
            },
            {
              num: "04",
              title: "After-Sales Care",
              desc: "Our relationship doesn't end at the handover. Enjoy priority servicing and exclusive owner benefits.",
            },
          ].map((item, i) => (
            <div className="about__why-item" key={i}>
              <span className="about__why-num">{item.num}</span>
              <div>
                <h4 className="about__why-title">{item.title}</h4>
                <p className="about__why-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Team ── */}
      <div className="about__team">
        <div className="container">
          <span className="about__eyebrow about__eyebrow--center">The People Behind Autoelite</span>
          <h2 className="about__section-title about__section-title--center">
            Meet Our <span className="about__accent">Leadership</span>
          </h2>
          <div className="about__team-grid">
            {team.map((member, i) => (
              <div className="about__team-card" key={i}>
                <div className="about__team-avatar">
                  <span>{member.initials}</span>
                </div>
                <h3 className="about__team-name">{member.name}</h3>
                <p className="about__team-role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Call to Action ── */}
      <div className="about__bottom-cta">
        <div className="container">
          <h2 className="about__cta-title">
            Ready to Find Your <span className="about__accent">Dream Car?</span>
          </h2>
          <p className="about__cta-sub">
            Visit an Autoelit showroom or browse our exclusive collection online.
          </p>
          <div className="about__cta-buttons">
            <a href="#inventory" className="about__cta about__cta--primary">
              Explore Inventory
            </a>
            <a href="#contact" className="about__cta about__cta--outline">
              Contact Us
            </a>
          </div>
        </div>
      </div>

    </section>
  );
};

export default AboutUs;
