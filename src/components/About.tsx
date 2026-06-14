export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrap reveal">
            <div className="about-image" role="img" aria-label="Apex Roofing master roofer">
              <img
                src="https://d8j0ntlcm91z4.cloudfront.net/user_32GPCC65gV2b5iJRANr3LJWCnf9/hf_20260613_210855_29bc76a4-ff41-4851-a90a-18ac349410d0.png"
                alt="Apex Roofing master roofer foreman"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                loading="lazy"
              />
            </div>
            <div className="about-badge" aria-label="25 years of experience">
              <span className="about-badge-num">25</span>
              <span className="about-badge-label">Years of<br />Excellence</span>
            </div>
          </div>

          <div className="about-content">
            <p className="eyebrow reveal">Our Story</p>
            <h2 className="section-title reveal reveal-delay-1">
              Built on Trust,<br />Driven by <em>Craft</em>
            </h2>
            <p className="reveal reveal-delay-2">
              Founded in 1999 by Master Roofer David Mercer, Apex Roofing Toronto has grown from a two-man operation to the GTA&apos;s most trusted roofing contractor — without ever compromising on quality.
            </p>
            <p className="reveal reveal-delay-3">
              Every project, from a single-family home in Etobicoke to a commercial complex in Scarborough, receives the same standard: meticulous workmanship, premium materials, and a team that takes pride in every shingle laid.
            </p>
            <div className="about-certs reveal reveal-delay-4">
              {[
                { label: "Licensed & Insured", icon: <><path d="M9 12l2 2 4-4"/><path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"/></> },
                { label: "WSIB Certified",     icon: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/> },
                { label: "10-Year Warranty",   icon: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 12l2 2 4-4"/></> },
              ].map(c => (
                <div key={c.label} className="cert-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{c.icon}</svg>
                  {c.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
