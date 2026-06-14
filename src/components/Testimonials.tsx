const Star = () => (
  <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
);
const Stars = () => (
  <div className="t-stars" aria-label="5 stars">{Array.from({length:5}).map((_,i)=><Star key={i}/>)}</div>
);

const reviews = [
  { text: "Apex replaced our entire roof in two days. The crew was professional, respectful of our property, and left the site spotless. The craftsmanship is genuinely exceptional — five years later and it still looks brand new.", author: "Sarah M.", role: "Homeowner · Rosedale, Toronto" },
  { text: "Called Apex after a major ice storm damaged our flat roof. They were on site within 3 hours for emergency repairs, then completed the full restoration the following week. Absolutely reliable when it counts.", author: "James K.", role: "Property Manager · Etobicoke" },
  { text: "We've used Apex for three properties across North York. Consistent quality, honest pricing, and a team that actually explains what they're doing. They're the only roofers we'll ever call.", author: "Linda T.", role: "Real Estate Investor · North York" },
];

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container">
        <div className="testimonials-head reveal">
          <p className="eyebrow">Client Reviews</p>
          <h2 className="section-title">What Toronto<br />Homeowners Say</h2>
        </div>
        <div className="testimonials-grid">
          {reviews.map((r, i) => (
            <div key={i} className={`testimonial-card reveal${i > 0 ? ` reveal-delay-${i as 1|2}` : ""}`}>
              <div className="t-quote" aria-hidden="true">&quot;</div>
              <Stars />
              <p className="t-text">{r.text}</p>
              <div className="t-divider" />
              <div className="t-author">{r.author}</div>
              <div className="t-role">{r.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
