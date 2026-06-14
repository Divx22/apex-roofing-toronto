const images = [
  { src: "https://d8j0ntlcm91z4.cloudfront.net/user_32GPCC65gV2b5iJRANr3LJWCnf9/hf_20260613_210758_650922c4-a842-4cd8-b0e5-36b6b5b39175.png", alt: "Residential roofing project in Rosedale Toronto", label: "Residential · Rosedale" },
  { src: "https://d8j0ntlcm91z4.cloudfront.net/user_32GPCC65gV2b5iJRANr3LJWCnf9/hf_20260613_210800_ed86a4a3-95c9-4c62-8b26-f95c48ec1f70.png", alt: "Commercial roofing project in North York",       label: "Commercial · North York" },
  { src: "https://d8j0ntlcm91z4.cloudfront.net/user_32GPCC65gV2b5iJRANr3LJWCnf9/hf_20260613_210803_c58a1bea-5bd4-4234-93af-9794198aefe0.png", alt: "Flat roof installation in Etobicoke",          label: "Flat Roof · Etobicoke" },
  { src: "https://d8j0ntlcm91z4.cloudfront.net/user_32GPCC65gV2b5iJRANr3LJWCnf9/hf_20260613_210805_d4378654-901c-4d1c-a398-888bc4146a20.png", alt: "Roof repair in Scarborough",                   label: "Repair · Scarborough" },
  { src: "https://d8j0ntlcm91z4.cloudfront.net/user_32GPCC65gV2b5iJRANr3LJWCnf9/hf_20260613_210851_faa71d4e-9052-445c-9035-f9be5e8163d1.png", alt: "Luxury residential roofing in Yorkville",     label: "Residential · Yorkville" },
];

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="container">
        <div className="gallery-head">
          <div className="reveal">
            <p className="eyebrow" style={{ marginBottom: 12 }}>Our Work</p>
            <h2 className="section-title">Recent Projects</h2>
          </div>
          <a href="#contact" className="gallery-link reveal">
            Start Your Project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
        <div className="gallery-grid">
          {images.map((img, i) => (
            <div key={i} className={`gallery-item reveal${i > 0 ? ` reveal-delay-${Math.min(i, 3) as 1|2|3}` : ""}`}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-label">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
