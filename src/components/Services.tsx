"use client";

const services = [
  {
    num: "01",
    title: "Residential Roofing",
    desc: "Complete roof installations and replacements using premium asphalt shingles, metal panels, and cedar shakes — tailored to your home.",
    icon: <><path d="M22 6 L40 20 L40 38 L4 38 L4 20 Z"/><path d="M15 38 L15 28 L22 28 L22 38"/><path d="M4 20 L22 6 L40 20"/></>,
  },
  {
    num: "02",
    title: "Commercial Roofing",
    desc: "Large-scale roofing solutions for commercial and industrial properties, including warehouses, retail buildings, and office complexes.",
    icon: <><rect x="4" y="14" width="36" height="24"/><path d="M4 14 L22 4 L40 14"/><line x1="16" y1="14" x2="16" y2="38"/><line x1="28" y1="14" x2="28" y2="38"/></>,
  },
  {
    num: "03",
    title: "Emergency Repairs",
    desc: "24/7 emergency response for storm damage, leaks, and structural failures. We're on call when you need us most.",
    icon: <><circle cx="22" cy="22" r="16"/><path d="M22 14 L22 22 L28 28"/><path d="M10 10 L14 14"/><path d="M22 6 L22 10"/></>,
  },
  {
    num: "04",
    title: "Roof Inspections",
    desc: "Detailed inspections with drone photography, written reports, and transparent recommendations. No surprises.",
    icon: <><path d="M8 36 L36 36"/><path d="M8 8 L36 8 L36 36 L8 36 Z"/><circle cx="22" cy="22" r="6"/><line x1="22" y1="8" x2="22" y2="16"/><line x1="22" y1="28" x2="22" y2="36"/><line x1="8" y1="22" x2="16" y2="22"/><line x1="28" y1="22" x2="36" y2="22"/></>,
  },
  {
    num: "05",
    title: "Flat Roofing",
    desc: "TPO, EPDM, and modified bitumen systems for flat and low-slope roofs, designed for durability in Toronto winters.",
    icon: <><rect x="6" y="16" width="32" height="20"/><path d="M6 16 L22 8 L38 16"/><line x1="6" y1="22" x2="38" y2="22"/><line x1="6" y1="28" x2="38" y2="28"/></>,
  },
  {
    num: "06",
    title: "Eavestroughs & Gutters",
    desc: "Seamless eavestrough installation, repair, and cleaning to protect your foundation from water damage year-round.",
    icon: <><path d="M6 16 Q14 12 22 16 Q30 20 38 16"/><path d="M6 16 L6 32"/><path d="M38 16 L38 32"/><path d="M6 32 Q14 28 22 32 Q30 36 38 32"/></>,
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">What We Do</p>
          <h2 className="section-title">Comprehensive Roofing<br />Solutions</h2>
          <p>From full replacements to emergency repairs, we handle every aspect of your roofing needs with precision and care.</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div key={s.num} className={`service-card reveal${i % 3 !== 0 ? ` reveal-delay-${(i % 3) as 1|2|3}` : ""}`}>
              <span className="service-num" aria-hidden="true">{s.num}</span>
              <svg className="service-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                {s.icon}
              </svg>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
