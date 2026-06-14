"use client";
import { useState, FormEvent } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-left">
            <p className="eyebrow reveal">Get in Touch</p>
            <h2 className="section-title reveal reveal-delay-1">Request a Free<br />Estimate Today</h2>
            <p className="reveal reveal-delay-2">Fill out the form and one of our estimators will be in touch within one business day. No obligation, no pressure — just an honest assessment.</p>
            <div className="contact-details reveal reveal-delay-3">
              {[
                { label: "Phone", value: <a href="tel:+14165550192" style={{color:"inherit"}}>(416) 555-0192</a>, icon: <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.7A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.56-.56a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15.92z"/> },
                { label: "Email", value: <a href="mailto:info@apexroofingtoronto.com" style={{color:"inherit"}}>info@apexroofingtoronto.com</a>, icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></> },
                { label: "Service Area", value: "Toronto & the Greater Toronto Area", icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></> },
                { label: "Hours", value: "Mon–Fri 7am–7pm · Sat 8am–4pm", icon: <><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></> },
              ].map(d => (
                <div key={d.label} className="contact-detail">
                  <div className="detail-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{d.icon}</svg>
                  </div>
                  <div>
                    <div className="detail-label">{d.label}</div>
                    <div className="detail-value">{d.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {submitted ? (
            <div className="contact-form reveal" style={{ display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:16, border:"1px solid var(--border)", padding:40 }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M9 12l2 2 4-4"/><path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"/></svg>
              <h3 style={{fontFamily:"var(--ff-head)",fontSize:"1.5rem"}}>Request Sent!</h3>
              <p style={{color:"var(--text-2)",textAlign:"center"}}>We&apos;ll be in touch within one business day.</p>
            </div>
          ) : (
            <form className="contact-form reveal reveal-delay-2" noValidate aria-label="Free estimate request form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fname">First Name <span aria-hidden="true">*</span></label>
                  <input type="text" id="fname" name="fname" placeholder="David" autoComplete="given-name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="lname">Last Name <span aria-hidden="true">*</span></label>
                  <input type="text" id="lname" name="lname" placeholder="Mercer" autoComplete="family-name" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
                  <input type="email" id="email" name="email" placeholder="you@example.com" autoComplete="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" name="phone" placeholder="(416) 000-0000" autoComplete="tel" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="service">Service Needed <span aria-hidden="true">*</span></label>
                <select id="service" name="service" required defaultValue="">
                  <option value="" disabled>Select a service…</option>
                  {["Residential Roofing","Commercial Roofing","Emergency Repair","Roof Inspection","Flat Roofing","Eavestroughs & Gutters","Other / Not Sure"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="address">Property Address</label>
                <input type="text" id="address" name="address" placeholder="123 Main St, Toronto, ON" autoComplete="street-address" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Tell Us More</label>
                <textarea id="message" name="message" placeholder="Describe your roofing needs, approximate size, any visible damage, preferred timing…" />
              </div>
              <button type="submit" className="form-submit">
                Send My Request
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
