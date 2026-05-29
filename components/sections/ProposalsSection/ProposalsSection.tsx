"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { Candidate } from "@/config/candidate";
import { GraduationCap, TrendingUp, Shield, Heart } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap size={28} />,
  TrendingUp:    <TrendingUp size={28} />,
  Shield:        <Shield size={28} />,
  Heart:         <Heart size={28} />,
};

export default function ProposalsSection({ candidate }: { candidate: Candidate }) {
  const { proposals } = candidate;
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: headerRef.current, start: "top 85%", once: true },
        }
      );
    }

    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
          delay: (i % 2) * 0.1,
        }
      );
    });
  }, []);

  return (
    <section id="propuestas" className="relative overflow-hidden" style={{ background: "#0a1628" }}>
      <div
        className="h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(200,169,81,0.25), transparent)" }}
      />

      <div className="container section-padding">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center mb-12 md:mb-16">
          <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "var(--color-secondary)" }}>
            El plan
          </span>
          <h2 className="text-white mt-4" style={{ fontFamily: "var(--font-heading-var)" }}>
            Propuestas concretas
          </h2>
          <p className="mt-4 max-w-xl" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body-var)" }}>
            No promesas de campaña. Compromisos con número, fecha y nombre.
          </p>
        </div>

        {/* Grid de propuestas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {proposals.map((proposal, i) => (
            <div
              key={proposal.id}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="group relative overflow-hidden rounded-3xl p-8 md:p-10 flex flex-col gap-6 opacity-0 transition-all duration-500 cursor-default"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${proposal.color}55`;
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
              }}
            >
              {/* Número grande decorativo */}
              <span
                className="absolute top-6 right-8 select-none"
                style={{
                  fontFamily: "var(--font-heading-var)",
                  fontSize: "7rem",
                  lineHeight: 1,
                  color: "rgba(255,255,255,0.04)",
                  transition: "color 0.4s",
                }}
              >
                0{i + 1}
              </span>

              {/* Icono */}
              <div
                className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${proposal.color}20`,
                  color: proposal.color,
                  border: `1px solid ${proposal.color}35`,
                }}
              >
                {iconMap[proposal.icon] ?? <span>◆</span>}
              </div>

              {/* Texto */}
              <div className="relative z-10 flex flex-col gap-2">
                <h3
                  className="text-white text-xl"
                  style={{ fontFamily: "var(--font-body-var)", fontWeight: 700 }}
                >
                  {proposal.title}
                </h3>
                <p
                  className="italic text-sm leading-relaxed"
                  style={{ color: "var(--color-secondary)", fontFamily: "var(--font-body-var)" }}
                >
                  "{proposal.headline}"
                </p>
                <p
                  className="text-sm leading-relaxed mt-1"
                  style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body-var)" }}
                >
                  {proposal.description}
                </p>
              </div>

              {/* Métricas */}
              <ul
                className="relative z-10 flex flex-col gap-2 pt-4"
                style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
              >
                {proposal.metrics.map((metric) => (
                  <li
                    key={metric}
                    className="flex items-center gap-3 text-sm"
                    style={{ color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-body-var)" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={proposal.color} strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
