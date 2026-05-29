"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { Candidate } from "@/config/candidate";

const avatarColors = ["#1a3a5c", "#c8a951", "#1a5c4a", "#5c1a3a"];

export default function TeamSection({ candidate }: { candidate: Candidate }) {
  const { team } = candidate;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll(".team-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 80%", once: true },
      }
    );
  }, []);

  return (
    <section id="equipo" className="relative overflow-hidden" style={{ background: "#0c1e35" }}>
      <div
        className="h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(200,169,81,0.25), transparent)" }}
      />

      <div className="container section-padding">
        <div className="text-center mb-12 md:mb-16">
          <span
            className="text-xs tracking-[0.3em] uppercase"
            style={{ color: "var(--color-secondary)", fontFamily: "var(--font-body-var)" }}
          >
            Las personas
          </span>
          <h2
            className="text-white mt-4"
            style={{ fontFamily: "var(--font-heading-var)" }}
          >
            El equipo detrás del cambio
          </h2>
          <p
            className="mt-4 max-w-lg mx-auto"
            style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body-var)" }}
          >
            Un liderazgo es tan fuerte como las personas que lo rodean.
          </p>
        </div>

        <div
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {team.map((member, i) => (
            <div
              key={member.name}
              className="team-card group flex flex-col gap-5 p-7 rounded-3xl opacity-0 transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,169,81,0.3)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {/* Avatar */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold"
                style={{
                  background: `linear-gradient(135deg, ${avatarColors[i]}, ${avatarColors[i]}aa)`,
                  fontFamily: "var(--font-heading-var)",
                  fontSize: "1.75rem",
                  letterSpacing: "0.05em",
                }}
              >
                {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>

              <div className="flex flex-col gap-1">
                <h3
                  className="text-white text-lg font-semibold"
                  style={{ fontFamily: "var(--font-body-var)" }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-xs tracking-wider uppercase"
                  style={{ color: "var(--color-secondary)", fontFamily: "var(--font-body-var)" }}
                >
                  {member.role}
                </p>
              </div>

              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body-var)" }}
              >
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
