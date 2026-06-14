"use client";
import { useEffect, useRef } from "react";

function StatItem({ target, suffix, label, delay }: { target: number; suffix: string; label: string; delay?: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el  = ref.current;
    const num = numRef.current;
    if (!el || !num) return;

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        el.classList.add("visible");
        const duration = 2000;
        const start = performance.now();
        const animate = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          num.textContent = String(Math.floor(ease * target));
          if (p < 1) requestAnimationFrame(animate);
          else num.textContent = String(target);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <div className={`stat-item reveal${delay ? ` reveal-delay-${delay}` : ""}`} ref={ref}>
      <div className="stat-num">
        <span ref={numRef}>0</span><span>{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" aria-label="Company statistics">
      <div className="stats-grid">
        <StatItem target={25}   suffix="+" label="Years in Business" />
        <StatItem target={1200} suffix="+" label="Projects Completed" delay={1} />
        <StatItem target={98}   suffix="%" label="Client Satisfaction" delay={2} />
        <div className="stat-item reveal reveal-delay-3">
          <div className="stat-num">5<span style={{ color: "var(--gold)" }}>★</span></div>
          <div className="stat-label">Google Rating</div>
        </div>
      </div>
    </section>
  );
}
