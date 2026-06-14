"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const clipRef    = useRef<HTMLDivElement>(null);
  const wrapRef    = useRef<HTMLDivElement>(null);
  const videoRef   = useRef<HTMLVideoElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);
  const subRef     = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const scrollElRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clip    = clipRef.current;
    const wrap    = wrapRef.current;
    const video   = videoRef.current;
    const eyebrow = eyebrowRef.current;
    const title   = titleRef.current;
    const sub     = subRef.current;
    const actions = actionsRef.current;
    const scrollEl = scrollElRef.current;
    if (!clip || !wrap || !video) return;

    const SCROLL_HEIGHT = 1500;
    const INITIAL = 25, FINAL = 75;
    const DAMPING = 0.1, FRAME_DT = 1 / 30;

    const lerp  = (a: number, b: number, t: number) => a + (b - a) * t;
    const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
    const smoothstep = (e0: number, e1: number, x: number) => {
      const t = clamp((x - e0) / (e1 - e0), 0, 1);
      return t * t * (3 - 2 * t);
    };
    const revealOp = (t: number, inS: number, inE: number) =>
      smoothstep(inS, inE, t);

    // Hide text immediately
    [eyebrow, title, sub, actions].forEach(el => {
      if (el) { el.style.opacity = "0"; el.style.transform = "translateY(24px)"; }
    });
    if (scrollEl) scrollEl.style.opacity = "0";

    let scrollTarget = window.scrollY;
    let scrollSmooth = window.scrollY;
    let lastVideoTime = -1;

    const onScroll = () => { scrollTarget = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });

    const applyReveal = (el: HTMLElement | null, inS: number, inE: number, yFrom: number) => {
      if (!el) return;
      const op = revealOp(scrollSmooth / SCROLL_HEIGHT, inS, inE);
      const y  = yFrom * (1 - smoothstep(inS, inE, clamp(scrollSmooth / SCROLL_HEIGHT, 0, 1)));
      el.style.opacity   = String(op);
      el.style.transform = `translateY(${y}px)`;
    };

    let rafId: number;
    const tick = () => {
      scrollSmooth += (scrollTarget - scrollSmooth) * DAMPING;
      const t = clamp(scrollSmooth / SCROLL_HEIGHT, 0, 1);

      // Clip-path
      const s = lerp(INITIAL, 0, t);
      const e = lerp(FINAL, 100, t);
      clip.style.clipPath = `polygon(${s}% ${s}%, ${e}% ${s}%, ${e}% ${e}%, ${s}% ${e}%)`;

      // Zoom
      wrap.style.transform = `scale(${lerp(1.7, 1.0, t)})`;

      // Text reveals
      applyReveal(eyebrow, 0.22, 0.40, 22);
      applyReveal(title,   0.30, 0.50, 28);
      applyReveal(sub,     0.40, 0.60, 22);
      applyReveal(actions, 0.50, 0.68, 18);

      // Scroll indicator
      if (scrollEl) {
        const ss = smoothstep(0.05, 0.18, t);
        const so = 1 - smoothstep(0.30, 0.48, t);
        scrollEl.style.opacity = String(ss * so);
      }

      // Video scrub
      if (video.readyState >= 1 && video.duration) {
        const target = t * video.duration;
        if (Math.abs(target - lastVideoTime) >= FRAME_DT) {
          if ((video as any).fastSeek) (video as any).fastSeek(target);
          else video.currentTime = target;
          lastVideoTime = target;
        }
      }

      rafId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="hero">
      <div className="hero-stage">
        <div className="hero-video-clip" ref={clipRef}>
          <div className="hero-video-wrap" ref={wrapRef}>
            <video
              className="hero-video"
              ref={videoRef}
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src="/hero.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="hero-overlay" />
        </div>

        <div className="hero-grid" />

        <div className="hero-roof-graphic" aria-hidden="true">
          <svg className="hero-roof-svg" viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M250 20 L480 200 L480 380 L20 380 L20 200 Z" stroke="#C9A84C" strokeWidth="1" fill="none"/>
            <path d="M250 20 L480 200" stroke="#C9A84C" strokeWidth="0.8"/>
            <path d="M250 20 L20 200" stroke="#C9A84C" strokeWidth="0.8"/>
            <path d="M180 200 L180 380" stroke="#C9A84C" strokeWidth="0.6" opacity="0.5"/>
            <path d="M320 200 L320 380" stroke="#C9A84C" strokeWidth="0.6" opacity="0.5"/>
            <path d="M20 280 L480 280" stroke="#C9A84C" strokeWidth="0.6" opacity="0.5"/>
          </svg>
        </div>

        <div className="hero-content-wrap">
          <div className="container">
            <div className="hero-content">
              <p className="eyebrow hero-eyebrow" ref={eyebrowRef}>Trusted in Toronto Since 1999</p>
              <h1 className="hero-title" ref={titleRef}>
                Roofing Built<br />to Last<br /><em>a Lifetime.</em>
              </h1>
              <p className="hero-sub" ref={subRef}>
                Toronto&apos;s premier roofing contractor — delivering superior craftsmanship, premium materials, and guaranteed results across the GTA for over 25 years.
              </p>
              <div className="hero-actions" ref={actionsRef}>
                <a href="#contact" className="btn-primary">
                  Get a Free Estimate
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
                <a href="#gallery" className="btn-ghost">View Our Work</a>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll" ref={scrollElRef} aria-hidden="true">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </div>
    </section>
  );
}
