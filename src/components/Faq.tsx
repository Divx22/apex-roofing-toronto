"use client";
import { useState } from "react";

const faqs = [
  { q: "How long does a roof replacement take?", a: "Most residential roof replacements take 1–3 days depending on size and complexity. Commercial projects vary but we always provide a detailed timeline before work begins. We work efficiently without cutting corners." },
  { q: "What roofing materials do you work with?", a: "We work with all major roofing materials including architectural asphalt shingles, steel and aluminum standing-seam metal, cedar shake, TPO, EPDM, and modified bitumen for flat roofs. We'll recommend the best option for your home's structure, climate exposure, and budget." },
  { q: "Do you offer financing options?", a: "Yes — we partner with several financing providers to offer flexible payment plans with 0% interest options for qualified homeowners. Ask us about financing during your free estimate consultation." },
  { q: "Are you licensed and insured in Ontario?", a: "Absolutely. Apex Roofing Toronto holds a valid Ontario contractor license, carries $5 million in general liability insurance, and is fully WSIB certified. All documentation is available on request before any work begins." },
  { q: "What warranty do you provide?", a: "We offer a 10-year workmanship warranty on all installations, backed by manufacturer warranties of up to 50 years on select shingle lines. Our warranty is transferable if you sell your home, adding real value to your property." },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button
        className="faq-question"
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        {q}
        <span className="faq-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
        </span>
      </button>
      <div className={`faq-answer${open ? " open" : ""}`} role="region">
        <div className="faq-answer-inner">{a}</div>
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    <section id="faq">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-left">
            <p className="eyebrow reveal">FAQ</p>
            <h2 className="section-title reveal reveal-delay-1">Common Questions<br />Answered</h2>
            <p className="reveal reveal-delay-2">Can&apos;t find what you&apos;re looking for? Our team is happy to walk you through any question, big or small.</p>
            <div className="faq-contact reveal reveal-delay-3">
              <p>Speak directly with our estimating team.</p>
              <a href="tel:+14165550192">
                Call (416) 555-0192
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
          <div className="faq-list reveal reveal-delay-2">
            {faqs.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
