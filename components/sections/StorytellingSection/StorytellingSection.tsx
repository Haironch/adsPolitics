"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { Candidate } from "@/config/candidate";

export default function StorytellingSection({ candidate }: { candidate: Candidate }) {
  const { storytelling } = candidate;
  const sectionRef  = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const cardRefs    = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Línea de progreso animada con scroll
    gsap.fromTo(progressRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 60%",
          scrub: true,
        },
      }
    );

    // Cards: en mobile entran desde abajo, en desktop desde los lados
    const mm = gsap.matchMedia();

    cardRefs.current.forEach((card, i) => {
      if (!card) return;

      mm.add("(max-width: 768px)", () => {
        gsap.fromTo(card,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          }
        );
      });

      mm.add("(min-width: 769px)", () => {
        gsap.fromTo(card,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          {
            opacity: 1, x: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 80%", once: true },
          }
        );
      });
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      id="historia"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: "#0c1e35" }}
    >
      <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(200,169,81,0.25), transparent)" }} />

      <div className="container section-padding">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <span className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--color-secondary)", fontFamily: "var(--font-body-var)" }}>
            La historia
          </span>
          <h2 className="text-white" style={{ fontFamily: "var(--font-heading-var)" }}>
            El camino hasta aquí
          </h2>
          <p className="mt-4 w-full max-w-sm md:max-w-lg text-base" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body-var)" }}>
            Cada momento lo formó. Cada experiencia lo preparó para este instante.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Línea vertical */}
          <div
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: "20px",
              // En desktop se centra con CSS
              background: "rgba(200,169,81,0.1)",
            }}
          >
            <div
              ref={progressRef}
              className="absolute top-0 left-0 w-full"
              style={{
                height: "100%",
                background: "linear-gradient(to bottom, var(--color-secondary), rgba(200,169,81,0.25))",
                transformOrigin: "top",
                transform: "scaleY(0)",
              }}
            />
          </div>

          {/* Override de posición en md+ */}
          <style>{`
            @media (min-width: 768px) {
              .timeline-line { left: 50% !important; transform: translateX(-50%); }
            }
          `}</style>

          <div className="timeline-line absolute top-0 bottom-0 w-px" style={{ left: "20px", pointerEvents: "none" }} />

          <div className="flex flex-col gap-12 md:gap-16">
            {storytelling.map((moment, i) => (
              <div
                key={moment.year}
                ref={(el) => { cardRefs.current[i] = el; }}
                className="relative flex opacity-0"
              >
                {/* Dot */}
                <div
                  className="absolute w-4 h-4 md:w-5 md:h-5 rounded-full z-10 shrink-0"
                  style={{
                    left: "12px",
                    top: "1.25rem",
                    background: "var(--color-secondary)",
                    boxShadow: "0 0 0 3px #0c1e35, 0 0 0 5px rgba(200,169,81,0.25)",
                    // En desktop se centra
                  }}
                />

                {/* En desktop: layout alternado. En mobile: todo a la derecha */}
                <div
                  className={`
                    ml-12 flex-1 min-w-0
                    md:flex-none md:ml-0 md:w-[44%]
                    ${i % 2 === 0
                      ? "md:mr-auto md:pr-14 md:text-right"
                      : "md:ml-auto md:pl-14"
                    }
                  `}
                >
                  <div
                    className="p-5 md:p-7 rounded-2xl"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <span
                      className="text-4xl md:text-5xl"
                      style={{ fontFamily: "var(--font-heading-var)", color: "var(--color-secondary)" }}
                    >
                      {moment.year}
                    </span>
                    <h3
                      className="text-white mt-1 mb-2 text-lg md:text-xl font-semibold"
                      style={{ fontFamily: "var(--font-body-var)" }}
                    >
                      {moment.title}
                    </h3>
                    <p
                      className="text-sm md:text-base leading-relaxed"
                      style={{ color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-body-var)" }}
                    >
                      {moment.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
