import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, useCountUp, useInView } from "../hooks/useImmersive";

/** Fades/slides children in when scrolled into view. Content stays in the DOM for crawlers. */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
}> = ({ children, delay = 0, className = "", as: Tag = "div" }) => {
  const { ref, inView } = useInView<HTMLElement>(0.15);
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal ${inView ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

/** Animated number. Renders the final value in the DOM text for no-JS/SEO via aria-label. */
export const CountUp: React.FC<{
  end: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}> = ({ end, decimals = 0, suffix = "", className }) => {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5, "0px"); // no inset: hero stats sit at the fold
  const v = useCountUp(end, inView);
  return (
    <span ref={ref} className={className} aria-label={`${end.toFixed(decimals)}${suffix}`}>
      <span aria-hidden="true">
        {v.toFixed(decimals)}
        {suffix}
      </span>
    </span>
  );
};

/** Thin blue progress bar showing scroll position. */
export const ScrollProgress: React.FC = () => {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.current?.style.setProperty("transform", `scaleX(${h > 0 ? window.scrollY / h : 0})`);
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px]" aria-hidden="true">
      <div
        ref={bar}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-[#2f6fed] to-[#7fa8ff]"
      />
    </div>
  );
};

/** 3D pointer tilt wrapper (no-op for reduced motion / touch). */
export const Tilt: React.FC<{ children: React.ReactNode; className?: string; max?: number }> = ({
  children,
  className = "",
  max = 8,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

/** Card that reveals on scroll and shows a cursor-following spotlight on hover. */
export const GlowCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
}> = ({ children, className = "", delay = 0, as: Tag = "div" }) => {
  const { ref, inView } = useInView<HTMLElement>(0.15);
  const move = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      ref={ref as React.Ref<never>}
      onMouseMove={move}
      className={`glow-card reveal ${inView ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span aria-hidden="true" className="glow-spot" />
      {children}
    </Tag>
  );
};

/** Stopwatch-style mm:ss:cc readout that ticks once scrolled into view. */
export const LiveTimer: React.FC<{ startMs: number; className?: string }> = ({ startMs, className }) => {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [ms, setMs] = useState(startMs);
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const t0 = performance.now();
    const id = setInterval(() => setMs(startMs + (performance.now() - t0)), 50);
    return () => clearInterval(id);
  }, [inView, startMs]);
  const p = (n: number) => String(Math.floor(n)).padStart(2, "0");
  const text = `${p(ms / 60000)}:${p((ms / 1000) % 60)}:${p((ms / 10) % 100)}`;
  return (
    <div ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {text}
    </div>
  );
};
