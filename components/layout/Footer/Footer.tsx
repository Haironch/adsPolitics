"use client";

import type { Candidate } from "@/config/candidate";

const footerLinks = [
  { label: "Inicio",     href: "#inicio" },
  { label: "Biografía",  href: "#biografia" },
  { label: "Historia",   href: "#historia" },
  { label: "Propuestas", href: "#propuestas" },
  { label: "Equipo",     href: "#equipo" },
  { label: "Contacto",   href: "#contacto" },
];

export default function Footer({ candidate }: { candidate: Candidate }) {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "#070f1c", borderTop: "1px solid rgba(255,255,255,0.06)" }}>

      {/* ── Fila principal ── */}
      <div className="container">
        <div
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 py-8 lg:py-10"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
        >
          {/* Marca */}
          <div className="flex flex-col gap-1 shrink-0">
            <span
              style={{
                fontFamily: "var(--font-body-var)",
                fontSize: "10px",
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "var(--color-secondary)",
              }}
            >
              {candidate.partyAbbr} · {candidate.year}
            </span>
            <span
              style={{
                fontFamily: "var(--font-heading-var)",
                fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                letterSpacing: "-0.01em",
                color: "#ffffff",
                lineHeight: 1.1,
              }}
            >
              {candidate.name}
            </span>
            <span
              style={{
                fontFamily: "var(--font-body-var)",
                fontSize: "13px",
                color: "rgba(255,255,255,0.3)",
                marginTop: "4px",
              }}
            >
              {candidate.slogan}
            </span>
          </div>

          {/* Links + social */}
          <div className="flex flex-col gap-5 lg:items-end">
            {/* Nav horizontal */}
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.38)", fontFamily: "var(--font-body-var)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--color-secondary)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.38)")}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Redes sociales */}
            <div className="flex items-center gap-5 flex-wrap">
              {Object.entries(candidate.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs capitalize transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-body-var)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--color-secondary)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.25)")}
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Barra legal ── */}
      <div className="container">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 py-4">
          <p
            style={{
              fontFamily: "var(--font-body-var)",
              fontSize: "11px",
              color: "rgba(255,255,255,0.18)",
              lineHeight: 1.5,
            }}
          >
            © {year} {candidate.name} · {candidate.party}
            <span style={{ color: "rgba(255,255,255,0.12)", display: "block", marginTop: "1px" }}>
              Financiamiento declarado conforme Decreto 1-85 — Ley Electoral Guatemala.
            </span>
          </p>

          <span
            style={{
              fontFamily: "var(--font-body-var)",
              fontSize: "9px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: "99px",
              border: "1px solid rgba(200,169,81,0.18)",
              color: "rgba(200,169,81,0.4)",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            Demo — Campaña Digital Premium
          </span>
        </div>
      </div>

    </footer>
  );
}
