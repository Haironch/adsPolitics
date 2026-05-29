"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import type { Candidate } from "@/config/candidate";

export default function HeroSection({ candidate }: { candidate: Candidate }) {
  const badgeRef      = useRef<HTMLSpanElement>(null);  // solo desktop
  const mobileHeroRef = useRef<HTMLDivElement>(null);   // foto + info en mobile
  const line1Ref      = useRef<HTMLDivElement>(null);
  const line2Ref      = useRef<HTMLDivElement>(null);
  const line3Ref      = useRef<HTMLDivElement>(null);
  const subRef        = useRef<HTMLParagraphElement>(null);
  const ctaRef        = useRef<HTMLDivElement>(null);
  const scrollRef     = useRef<HTMLDivElement>(null);
  const contentRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.8 });

    // Badge desktop + bloque mobile arrancan en paralelo
    tl.fromTo(badgeRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
    )
    .fromTo(mobileHeroRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
      "<"           // mismo instante que el badge
    )
    .fromTo([line1Ref.current, line2Ref.current, line3Ref.current],
      { yPercent: 115, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power4.out" },
      "-=0.4"
    )
    .fromTo(subRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
      "-=0.3"
    )
    .fromTo(ctaRef.current?.children ?? [],
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" },
      "-=0.4"
    )
    .fromTo(scrollRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      "-=0.1"
    );

    // Parallax solo en desktop
    const mm = gsap.matchMedia();
    mm.add("(min-width: 769px)", () => {
      gsap.to(contentRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "30% top",
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#0a1628" }}
    >
      {/* ── Aurora background ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div
          className="aurora-blob absolute rounded-full"
          style={{
            width: "min(70vw, 800px)", height: "min(70vw, 800px)",
            top: "-15%", left: "-10%",
            background: "radial-gradient(circle, #1a3a5c 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "aurora-1 18s ease-in-out infinite",
          }}
        />
        <div
          className="aurora-blob absolute rounded-full"
          style={{
            width: "min(40vw, 500px)", height: "min(40vw, 500px)",
            top: "30%", left: "20%",
            background: "radial-gradient(circle, #0d2d50 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "aurora-3 30s ease-in-out infinite",
          }}
        />
      </div>

      {/* ── Foto desktop — panel derecho cinematográfico ── */}
      <div
        className="hidden md:block absolute right-0 top-0 h-full"
        style={{ width: "48%", zIndex: 1 }}
        aria-hidden
      >
        <div
          className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none"
          style={{
            width: "45%",
            background: "linear-gradient(to right, #0a1628 0%, rgba(10,22,40,0.7) 50%, transparent 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
          style={{
            height: "35%",
            background: "linear-gradient(to top, #0a1628 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ background: "rgba(10,22,40,0.18)", mixBlendMode: "multiply" }}
        />
        <Image
          src={candidate.hero.candidateImage}
          alt={candidate.name}
          fill
          priority
          className="object-cover object-top"
          sizes="48vw"
        />
      </div>

      {/* ── Contenido principal ── */}
      <div
        ref={contentRef}
        className="container relative pt-28 md:pt-32 pb-24 md:pb-32 flex flex-col gap-5 md:gap-7"
        style={{ zIndex: 2 }}
      >

        {/* ── Mobile: foto + info en fila (oculto en md+) ── */}
        <div
          ref={mobileHeroRef}
          className="md:hidden flex items-center gap-4 opacity-0"
        >
          {/* Retrato compacto */}
          <div
            className="relative rounded-xl overflow-hidden shrink-0"
            style={{ width: "min(105px, 28vw)", aspectRatio: "3/4" }}
          >
            {/* Fade derecho — la foto se integra con el fondo */}
            <div
              className="absolute top-0 right-0 bottom-0 z-10 pointer-events-none"
              style={{
                width: "45%",
                background: "linear-gradient(to left, #0a1628 0%, transparent 100%)",
              }}
            />
            {/* Fade inferior */}
            <div
              className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
              style={{
                height: "28%",
                background: "linear-gradient(to top, #0a1628 0%, transparent 100%)",
              }}
            />
            <Image
              src={candidate.hero.candidateImage}
              alt={candidate.name}
              fill
              priority
              className="object-cover object-top"
              sizes="105px"
            />
          </div>

          {/* Panel de información */}
          <div className="flex flex-col justify-center gap-2 min-w-0">
            {/* Partido + año */}
            <div className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{
                  background: "var(--color-secondary)",
                  animation: "pulse-glow 2s ease-in-out infinite",
                }}
              />
              <span
                className="text-[10px] tracking-[0.22em] uppercase"
                style={{ color: "var(--color-secondary)", fontFamily: "var(--font-body-var)" }}
              >
                {candidate.partyAbbr} · {candidate.year}
              </span>
            </div>

            {/* Nombre */}
            <span
              className="leading-none"
              style={{
                fontFamily: "var(--font-heading-var)",
                fontSize: "clamp(1.4rem, 5.8vw, 1.7rem)",
                color: "#ffffff",
                letterSpacing: "-0.01em",
              }}
            >
              {candidate.name}
            </span>

            {/* Cargo */}
            <span
              className="text-[11px] leading-snug"
              style={{
                color: "rgba(255,255,255,0.38)",
                fontFamily: "var(--font-body-var)",
                maxWidth: "160px",
              }}
            >
              {candidate.title}
            </span>
          </div>
        </div>

        {/* ── Badge desktop (oculto en mobile) ── */}
        <span
          ref={badgeRef}
          className="hidden md:inline-flex items-center gap-2 self-start px-4 py-2 rounded-full text-xs tracking-[0.18em] uppercase opacity-0"
          style={{
            border: "1px solid rgba(200,169,81,0.35)",
            color: "var(--color-secondary)",
            backdropFilter: "blur(8px)",
            background: "rgba(200,169,81,0.06)",
            fontFamily: "var(--font-body-var)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: "var(--color-secondary)", animation: "pulse-glow 2s ease-in-out infinite" }}
          />
          {candidate.party} · {candidate.year}
        </span>

        {/* ── Headline ── */}
        {/* Mobile: ancho completo. Desktop: limitado al 55% para no tapar la foto */}
        <div className="flex flex-col gap-0 leading-none w-full md:max-w-[55%]">
          {(["Guatemala", "merece", "más."] as const).map((word, i) => (
            <div key={word} className="overflow-hidden py-1">
              <div
                ref={i === 0 ? line1Ref : i === 1 ? line2Ref : line3Ref}
                className="opacity-0"
                style={{
                  fontFamily: "var(--font-heading-var)",
                  fontSize: "clamp(3.5rem, 10vw, 8.5rem)",
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                  color: i === 2 ? "var(--color-secondary)" : "#ffffff",
                }}
              >
                {word}
              </div>
            </div>
          ))}
        </div>

        {/* ── Subheadline ── */}
        {/* Mobile: ancho completo. Desktop: máximo 420px */}
        <p
          ref={subRef}
          className="opacity-0 w-full md:max-w-[420px]"
          style={{
            fontSize: "clamp(0.95rem, 1.4vw, 1.125rem)",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.6)",
            fontFamily: "var(--font-body-var)",
          }}
        >
          {candidate.hero.subheadline}
        </p>

        {/* ── CTAs ── */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 mt-1">
          <a
            href={candidate.hero.cta.primary.href}
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-semibold text-sm transition-all duration-300 active:scale-95"
            style={{
              background: "var(--color-secondary)",
              color: "var(--color-dark)",
              fontFamily: "var(--font-body-var)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(200,169,81,0.45)";
              (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            {candidate.hero.cta.primary.label}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href={candidate.hero.cta.secondary.href}
            className="inline-flex items-center justify-center px-7 py-4 rounded-full font-semibold text-sm transition-all duration-300 active:scale-95"
            style={{
              border: "1px solid rgba(255,255,255,0.2)",
              color: "rgba(255,255,255,0.85)",
              fontFamily: "var(--font-body-var)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.45)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.2)";
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            {candidate.hero.cta.secondary.label}
          </a>
        </div>

        {/* ── Scroll indicator ── */}
        <div
          ref={scrollRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
          style={{ zIndex: 3 }}
        >
          <span
            className="text-[10px] tracking-[0.3em] uppercase hidden sm:block"
            style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-body-var)" }}
          >
            Scroll
          </span>
          <div className="w-px h-12 overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
            <div
              className="w-full h-full"
              style={{ background: "var(--color-secondary)", animation: "scroll-line 2s ease-in-out infinite" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
