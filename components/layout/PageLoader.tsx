"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export default function PageLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!loaderRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => setHidden(true),
    });

    // Fade in name
    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
    )
    // Draw line
    .fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.8, ease: "power3.inOut", transformOrigin: "left" }
    )
    // Hold briefly
    .to({}, { duration: 0.3 })
    // Slide up exit
    .to(loaderRef.current, {
      yPercent: -100,
      duration: 0.9,
      ease: "power4.inOut",
    });
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a1628]"
    >
      <div ref={textRef} className="text-center">
        <p
          className="text-[var(--color-secondary)] text-xs tracking-[0.4em] uppercase mb-4"
          style={{ fontFamily: "var(--font-body-var)" }}
        >
          Movimiento Renovación Guatemala
        </p>
        <h1
          className="text-white text-5xl md:text-7xl tracking-tight"
          style={{ fontFamily: "var(--font-heading-var)" }}
        >
          Hairon Yac
        </h1>
      </div>
      <div
        ref={lineRef}
        className="mt-8 h-px w-48 bg-[var(--color-secondary)]"
        style={{ transformOrigin: "left" }}
      />
    </div>
  );
}
