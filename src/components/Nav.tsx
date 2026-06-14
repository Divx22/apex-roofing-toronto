"use client";
import { useEffect, useRef, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
      <nav id="nav" className={scrolled ? "scrolled" : ""}>
        <div className="container">
          <div className="nav-inner">
            <a href="#hero" className="nav-logo">
              <span className="nav-logo-top">Apex Roofing</span>
              <span className="nav-logo-sub">Toronto, Ontario</span>
            </a>
            <ul className="nav-links" role="navigation" aria-label="Main navigation">
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#gallery">Projects</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
            <a href="#contact" className="nav-cta">Free Estimate</a>
            <button
              className="nav-hamburger"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(v => !v)}
            >
              <span style={{ transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : undefined }} />
              <span style={{ opacity: menuOpen ? 0 : 1 }} />
              <span style={{ transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : undefined }} />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Navigation menu">
        {["services","about","gallery","testimonials","faq","contact"].map(id => (
          <a key={id} href={`#${id}`} className="mobile-link" onClick={close}>
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
      </div>
    </>
  );
}
