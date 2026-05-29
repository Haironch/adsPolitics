"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface TextRevealProps {
  children: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  withScrollTrigger?: boolean;
}

export default function TextReveal({
  children,
  as: Tag = "p",
  className = "",
  delay = 0,
  stagger = 0.07,
  duration = 0.9,
  withScrollTrigger = true,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const words = containerRef.current.querySelectorAll<HTMLElement>(".tr-word");

    const anim = gsap.fromTo(
      words,
      { yPercent: 115, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration,
        stagger,
        ease: "power4.out",
        delay,
        scrollTrigger: withScrollTrigger
          ? { trigger: containerRef.current, start: "top 88%", once: true }
          : undefined,
      }
    );

    return () => {
      anim.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === containerRef.current) st.kill();
      });
    };
  }, [delay, stagger, duration, withScrollTrigger]);

  const words = children.split(" ");

  return (
    // @ts-expect-error — dynamic tag
    <Tag ref={containerRef} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="tr-wrap"
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}
        >
          <span
            className="tr-word"
            style={{ display: "inline-block" }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
