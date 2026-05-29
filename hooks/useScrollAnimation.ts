"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "./useReducedMotion";

export const useScrollAnimation = <T extends Element>(
  animationFn: (el: T) => gsap.core.Tween | gsap.core.Timeline,
  deps: unknown[] = []
) => {
  const ref = useRef<T>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!ref.current || prefersReduced) return;
    const tween = animationFn(ref.current);
    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced, ...deps]);

  return ref;
};
