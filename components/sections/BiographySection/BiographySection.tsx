"use client";

import Image from "next/image";
import type { Candidate } from "@/config/candidate";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Counter from "@/components/ui/Counter";

export default function BiographySection({ candidate }: { candidate: Candidate }) {
  const { biography, name } = candidate;

  return (
    <section id="biografia" className="relative overflow-hidden" style={{ background: "#0a1628" }}>

      {/* ── Separador superior ── */}
      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(200,169,81,0.3), transparent)" }}
      />

      <div className="container section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* ── Columna izquierda: texto ── */}
          <div className="flex flex-col gap-8">
            <ScrollReveal>
              <span
                className="text-xs tracking-[0.3em] uppercase"
                style={{ color: "var(--color-secondary)", fontFamily: "var(--font-body-var)" }}
              >
                Quién es
              </span>
              <h2
                className="mt-4 text-white"
                style={{ fontFamily: "var(--font-heading-var)" }}
              >
                {name}
              </h2>
              <div
                className="mt-3 h-px w-16"
                style={{ background: "var(--color-secondary)", animation: "line-draw 0.8s ease forwards" }}
              />
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <blockquote
                className="text-xl md:text-2xl leading-relaxed italic"
                style={{
                  color: "rgba(255,255,255,0.75)",
                  borderLeft: "2px solid var(--color-secondary)",
                  paddingLeft: "1.5rem",
                  fontFamily: "var(--font-body-var)",
                }}
              >
                "El primer candidato que entendió que política no es un cargo — es responsabilidad."
              </blockquote>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="flex flex-col gap-4">
              {biography.paragraphs.map((p, i) => (
                <p
                  key={i}
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.8,
                    fontFamily: "var(--font-body-var)",
                  }}
                >
                  {p}
                </p>
              ))}
            </ScrollReveal>

            {/* Educación */}
            <ScrollReveal delay={0.25} className="flex flex-col gap-3 pt-4">
              <p
                className="text-xs tracking-[0.2em] uppercase"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                Formación académica
              </p>
              {biography.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex items-start gap-3 py-3"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <span
                    className="text-sm font-bold shrink-0"
                    style={{ color: "var(--color-secondary)" }}
                  >
                    {edu.year}
                  </span>
                  <div>
                    <p className="text-white text-sm font-medium">{edu.degree}</p>
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>{edu.institution}</p>
                  </div>
                </div>
              ))}
            </ScrollReveal>
          </div>

          {/* ── Columna derecha: foto + stats ── */}
          <div className="flex flex-col gap-6">
            {/* Foto del candidato */}
            <ScrollReveal className="relative overflow-hidden rounded-2xl aspect-[4/3] lg:aspect-[3/4]">
              <Image
                src="/images/candidate/hairon.jpg"
                alt={name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay sutil para mantener profundidad */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(10,22,40,0.6) 0%, transparent 50%)",
                }}
              />
              {/* Nombre y ciudad sobre la foto */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <p
                  style={{
                    fontFamily: "var(--font-heading-var)",
                    fontSize: "1.5rem",
                    color: "#ffffff",
                    lineHeight: 1,
                  }}
                >
                  {name}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body-var)",
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--color-secondary)",
                    marginTop: "4px",
                  }}
                >
                  {biography.hometown}
                </p>
              </div>
            </ScrollReveal>

            {/* Stats grid */}
            <ScrollReveal stagger={0.1} className="grid grid-cols-2 gap-4">
              {biography.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1 p-5 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <Counter
                    value={stat.value}
                    className="text-4xl font-bold"
                    style={{ color: "var(--color-secondary)", fontFamily: "var(--font-heading-var)" } as React.CSSProperties}
                  />
                  <span
                    className="text-xs leading-tight"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
