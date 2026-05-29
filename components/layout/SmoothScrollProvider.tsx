"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { initLenis, destroyLenis } from "@/lib/lenis";

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = initLenis();
    lenis.on("scroll", ScrollTrigger.update);

    // Guardar referencia para cleanup correcto (sin esto hay memory leak)
    const tickFn = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickFn);
    gsap.ticker.lagSmoothing(0, 0);

    return () => {
      gsap.ticker.remove(tickFn);
      destroyLenis();
    };
  }, []);

  return <>{children}</>;
}
