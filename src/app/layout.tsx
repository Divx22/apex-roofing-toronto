"use client";
import "./globals.css";
import { useEffect, useRef } from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    const dot  = dotRef.current;
    const ring = ringRef.current;
    const body = document.body;
    if (!dot || !ring) return;

    let mx = -200, my = -200, rx = -200, ry = -200;
    const DAMP = 0.13;

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    const HOVER_SEL = "a, button, [role='button'], .service-card, .gallery-item, .faq-question, label, .btn-primary, .btn-ghost, .testimonial-card";
    const TEXT_SEL  = "p, h1, h2, h3, h4, li, span, blockquote";

    const onOver = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest(HOVER_SEL)) {
        body.classList.add("cursor-hover"); body.classList.remove("cursor-text");
      } else if (t.closest(TEXT_SEL)) {
        body.classList.add("cursor-text"); body.classList.remove("cursor-hover");
      } else {
        body.classList.remove("cursor-hover", "cursor-text");
      }
    };

    const onDown = () => ring.classList.add("clicking");
    const onUp   = () => ring.classList.remove("clicking");
    const onLeave = () => { dot.style.opacity = "0"; ring.style.opacity = "0"; };
    const onEnter = () => { dot.style.opacity = "1"; ring.style.opacity = "1"; };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup",   onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    let rafId: number;
    const tick = () => {
      dot.style.transform  = `translate(calc(${mx}px - 50%), calc(${my}px - 50%))`;
      rx += (mx - rx) * DAMP;
      ry += (my - ry) * DAMP;
      ring.style.transform = `translate(calc(${rx}px - 50%), calc(${ry}px - 50%))`;
      rafId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup",   onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Apex Roofing Toronto | Premier Roofing Experts</title>
        <meta name="description" content="Toronto's premier roofing contractor. 25+ years of excellence in residential and commercial roofing. Licensed, insured, and trusted across the GTA." />
        <meta name="theme-color" content="#080706" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Apex Roofing Toronto | Premier Roofing Experts" />
        <meta property="og:description" content="Toronto's premier roofing contractor. 25+ years of excellence, 1,200+ projects completed, 10-year warranty." />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;1,6..96,400;1,6..96,600&family=Jost:wght@300;400;500;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RoofingContractor",
          "name": "Apex Roofing Toronto",
          "telephone": "+14165550192",
          "email": "info@apexroofingtoronto.com",
          "foundingDate": "1999",
          "areaServed": "Greater Toronto Area",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "5", "reviewCount": "1200" }
        })}} />
      </head>
      <body>
        {children}
        <div id="cursor-dot"  ref={dotRef}  />
        <div id="cursor-ring" ref={ringRef} />
      </body>
    </html>
  );
}
