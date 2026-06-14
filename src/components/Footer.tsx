export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo">
              <span className="nav-logo-top">Apex Roofing</span>
              <span className="nav-logo-sub">Toronto, Ontario</span>
            </div>
            <p>Toronto&apos;s trusted roofing contractor since 1999. Built on integrity, driven by craftsmanship, backed by a 10-year warranty.</p>
            <div className="footer-socials">
              {[
                { label: "Facebook", icon: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/> },
                { label: "Instagram", icon: <><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></> },
                { label: "Google", icon: <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/> },
              ].map(s => (
                <a key={s.label} href="#" className="social-link" aria-label={s.label}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{s.icon}</svg>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {["Residential Roofing","Commercial Roofing","Emergency Repairs","Roof Inspections","Flat Roofing","Eavestroughs"].map(s => (
                <li key={s}><a href="#services">{s}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#gallery">Our Projects</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Service Areas</h4>
            <ul>
              {["Downtown Toronto","North York","Etobicoke","Scarborough","Mississauga","Markham"].map(a => (
                <li key={a}><a href="#">{a}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Apex Roofing Toronto. All rights reserved. · <a href="#">Privacy Policy</a> · <a href="#">Terms of Service</a></p>
          <p>Licensed Ontario Roofing Contractor · WSIB #1234567 · $5M Liability Insurance</p>
        </div>
      </div>
    </footer>
  );
}
