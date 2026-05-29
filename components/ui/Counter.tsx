"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface CounterProps {
  value: string;
  className?: string;
  style?: React.CSSProperties;
  duration?: number;
}

export default function Counter({ value, className = "", style, duration = 2 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    // Extraer número del string (ej: "15+", "47", "120K+")
    const raw = value.replace(/[^0-9]/g, "");
    const suffix = value.replace(/[0-9]/g, "");
    const target = parseInt(raw, 10);

    if (!target) {
      if (ref.current) ref.current.textContent = value;
      return;
    }

    const proxy = { val: 0 };

    const anim = gsap.to(proxy, {
      val: target,
      duration,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
        once: true,
      },
      onUpdate() {
        if (ref.current) {
          ref.current.textContent = `${Math.round(proxy.val)}${suffix}`;
        }
      },
    });

    return () => { anim.kill(); };
  }, [value, duration]);

  return (
    <span ref={ref} className={className} style={style}>
      {value}
    </span>
  );
}
