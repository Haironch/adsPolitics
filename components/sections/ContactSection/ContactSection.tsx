"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { Candidate } from "@/config/candidate";

export default function ContactSection({ candidate }: { candidate: Candidate }) {
  const { contact, social, name } = candidate;
  const sectionRef = useRef<HTMLElement>(null);
  const waMessage  = encodeURIComponent(`Hola, me interesa saber más sobre la campaña de ${name}.`);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".cta-reveal"),
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
      }
    );
  }, []);

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: "#0a1628" }}
    >
      <div
        className="h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(200,169,81,0.25), transparent)" }}
      />

      {/* Aurora fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div
          className="aurora-blob absolute rounded-full"
          style={{
            width: "min(80vw, 900px)", height: "min(80vw, 900px)",
            top: "50%", left: "50%", transform: "translate(-50%, -50%)",
            background: "radial-gradient(circle, rgba(26,58,92,0.6) 0%, transparent 65%)",
            filter: "blur(100px)",
          }}
        />
        <div
          className="aurora-blob absolute rounded-full"
          style={{
            width: "min(40vw, 500px)", height: "min(40vw, 500px)",
            bottom: "-10%", right: "10%",
            background: "radial-gradient(circle, rgba(200,169,81,0.15) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="container section-padding">
        <div className="max-w-2xl mx-auto flex flex-col items-center text-center gap-10 relative z-10">

          <div className="cta-reveal flex flex-col items-center gap-4">
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "var(--color-secondary)" }}
            >
              Únete
            </span>
            <h2
              className="text-white"
              style={{ fontFamily: "var(--font-heading-var)" }}
            >
              Sé parte del cambio
            </h2>
            <p
              className="text-lg max-w-md leading-relaxed"
              style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body-var)" }}
            >
              Guatemala necesita que más guatemaltecos se involucren.
              Comparte, conversa, actúa.
            </p>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-reveal group inline-flex items-center gap-3 px-10 py-5 rounded-full font-bold text-lg transition-all duration-300"
            style={{
              background: "var(--color-secondary)",
              color: "var(--color-dark)",
              fontFamily: "var(--font-body-var)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "scale(1.05)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 50px rgba(200,169,81,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.975-1.302A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
            </svg>
            Escríbenos por WhatsApp
          </a>

          {/* Separador */}
          <div className="cta-reveal flex items-center gap-4 w-full max-w-xs">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.1)" }} />
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>o síguenos en</span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.1)" }} />
          </div>

          {/* Redes */}
          <div className="cta-reveal flex flex-wrap items-center justify-center gap-6">
            {Object.entries(social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="capitalize text-sm font-medium transition-colors duration-200"
                style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body-var)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--color-secondary)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)")}
              >
                {platform}
              </a>
            ))}
          </div>

          {/* Email */}
          <p
            className="cta-reveal text-sm"
            style={{ color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-body-var)" }}
          >
            También en{" "}
            <a
              href={`mailto:${contact.email}`}
              className="transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.5)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--color-secondary)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)")}
            >
              {contact.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
