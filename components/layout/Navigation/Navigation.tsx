"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { Candidate } from "@/config/candidate";

const navLinks = [
  { label: "Inicio",     href: "#inicio" },
  { label: "Biografía",  href: "#biografia" },
  { label: "Historia",   href: "#historia" },
  { label: "Propuestas", href: "#propuestas" },
  { label: "Equipo",     href: "#equipo" },
];

export default function Navigation({ candidate }: { candidate: Candidate }) {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [progress,  setProgress]  = useState(0);
  const navRef = useRef<HTMLElement>(null);

  /* ── Scroll listener ─────────────────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.body.scrollHeight - window.innerHeight;
      setScrolled(y > 80);
      setProgress(max > 0 ? (y / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Entrada de la nav post-loader ──────────────────────────────────── */
  useEffect(() => {
    if (!navRef.current) return;
    // gsap.set evita que React tenga opacity-0 en className y cause conflictos
    gsap.set(navRef.current, { opacity: 0, y: -16 });
    gsap.to(navRef.current, {
      opacity: 1, y: 0,
      duration: 0.7,
      delay: 2.5,
      ease: "power3.out",
    });
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  /* ── Estilos dinámicos ───────────────────────────────────────────────── */
  const headerStyle: React.CSSProperties = scrolled
    ? {
        background: "rgba(10, 22, 40, 0.92)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 4px 40px rgba(0,0,0,0.3)",
      }
    : {
        // Siempre hay fondo sutil en la navbar para separar del contenido del hero
        background: "linear-gradient(to bottom, rgba(10,22,40,0.75) 0%, rgba(10,22,40,0) 100%)",
      };

  return (
    <>
      {/* ── Barra de progreso de scroll ── */}
      <div
        aria-hidden
        className="fixed top-0 left-0 z-[60] h-[2px] pointer-events-none transition-all duration-75"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, var(--color-primary), var(--color-secondary))",
          opacity: progress > 1 ? 1 : 0,
        }}
      />

      <header
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={headerStyle}
      >
        {/* ── Desktop / tablet-wide row ─────────────────────────────── */}
        <div
          className="container flex items-center justify-between"
          style={{ height: scrolled ? "60px" : "72px", transition: "height 0.4s ease" }}
        >
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => { e.preventDefault(); scrollTo("#inicio"); }}
            className="flex flex-col justify-center leading-none shrink-0 group"
            style={{ gap: "1px" }}
          >
            {/* Party abbr — oculto en mobile para no recargar */}
            <span
              className="hidden sm:block"
              style={{
                fontFamily: "var(--font-body-var)",
                fontSize: "9px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--color-secondary)",
                lineHeight: 1,
              }}
            >
              {candidate.partyAbbr}
            </span>
            <span
              style={{
                fontFamily: "var(--font-heading-var)",
                /* Mobile: más pequeño para no ocupar tanto espacio */
                fontSize: "clamp(1.25rem, 2vw, 1.75rem)",
                letterSpacing: "-0.01em",
                color: "#ffffff",
                lineHeight: 1,
                transition: "color 0.2s",
              }}
            >
              {candidate.name}
            </span>
          </a>

          {/* ── Nav desktop — visible en lg+ ── */}
          <nav
            className="hidden lg:flex items-center"
            style={{ gap: "clamp(1.5rem, 2.5vw, 2.5rem)" }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className="relative py-1 text-sm font-medium group"
                style={{
                  color: "rgba(255,255,255,0.55)",
                  fontFamily: "var(--font-body-var)",
                  transition: "color 0.2s",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)")}
              >
                {link.label}
                {/* Underline animado */}
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                  style={{ background: "var(--color-secondary)" }}
                />
              </a>
            ))}

            <a
              href="#contacto"
              onClick={(e) => { e.preventDefault(); scrollTo("#contacto"); }}
              className="ml-2 inline-flex items-center justify-center rounded-full font-semibold text-sm transition-all duration-250"
              style={{
                padding: "10px 24px",
                background: "var(--color-secondary)",
                color: "var(--color-dark)",
                fontFamily: "var(--font-body-var)",
                whiteSpace: "nowrap",
                letterSpacing: "0.01em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 28px rgba(200,169,81,0.5)";
                (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.transform = "scale(1)";
              }}
            >
              Únete
            </a>
          </nav>

          {/* ── Burger — visible en < lg ── */}
          <button
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            className="lg:hidden flex flex-col justify-center items-center w-11 h-11 shrink-0"
            style={{ gap: "6px" }}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-6 transition-all duration-300"
                style={{
                  height: "1.5px",
                  background: "rgba(255,255,255,0.85)",
                  transformOrigin: "center",
                  transform: menuOpen
                    ? i === 0 ? "rotate(45deg) translate(0, 7.5px)"
                    : i === 1 ? "scaleX(0)"
                    : "rotate(-45deg) translate(0, -7.5px)"
                    : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>

        {/* ── Mobile menu ───────────────────────────────────────────────── */}
        <div
          className="lg:hidden overflow-hidden"
          style={{
            maxHeight: menuOpen ? "480px" : "0",
            opacity: menuOpen ? 1 : 0,
            transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease",
            borderTop: menuOpen ? "1px solid rgba(255,255,255,0.07)" : "none",
            background: "rgba(10, 22, 40, 0.96)",
            backdropFilter: "blur(24px)",
          }}
        >
          <nav className="container flex flex-col py-8" style={{ gap: "4px" }}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className="py-3 text-2xl transition-colors duration-200"
                style={{
                  fontFamily: "var(--font-heading-var)",
                  color: "rgba(255,255,255,0.7)",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--color-secondary)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)")}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={(e) => { e.preventDefault(); scrollTo("#contacto"); }}
              className="self-start mt-5 inline-flex items-center justify-center rounded-full font-semibold text-base"
              style={{
                padding: "14px 36px",
                background: "var(--color-secondary)",
                color: "var(--color-dark)",
                fontFamily: "var(--font-body-var)",
              }}
            >
              Únete al movimiento
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
