"use client";

import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { gsap } from "@/lib/gsap";
import type { Candidate } from "@/config/candidate";

interface ShareSectionProps {
  candidate: Candidate;
  siteUrl?: string;
}

const shareLinks = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    color: "#25D366",
    getUrl: (url: string, name: string) =>
      `https://wa.me/?text=${encodeURIComponent(`Conoce la propuesta de ${name}: ${url}`)}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.975-1.302A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
      </svg>
    ),
  },
  {
    id: "facebook",
    label: "Facebook",
    color: "#1877F2",
    getUrl: (url: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    id: "twitter",
    label: "X / Twitter",
    color: "#1DA1F2",
    getUrl: (url: string, name: string) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Conoce la propuesta de ${name}`)}&url=${encodeURIComponent(url)}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function ShareSection({ candidate, siteUrl }: ShareSectionProps) {
  const qrUrl     = siteUrl ?? candidate.meta.siteUrl;
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".share-reveal"),
      { opacity: 0, y: 35 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      }
    );
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(qrUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback silencioso
    }
  };

  return (
    <section
      ref={sectionRef}
      id="compartir"
      className="relative overflow-hidden"
      style={{ background: "#0a1628" }}
    >
      <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(200,169,81,0.25), transparent)" }} />

      <div className="container section-padding">
        {/* Header */}
        <div className="share-reveal flex flex-col items-center text-center mb-12 md:mb-16">
          <span className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--color-secondary)", fontFamily: "var(--font-body-var)" }}>
            Comparte
          </span>
          <h2 className="text-white" style={{ fontFamily: "var(--font-heading-var)" }}>
            ¿Ya lo compartiste?
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body-var)" }}>
            La política cambia cuando más personas se involucran.
            Comparte esta propuesta con tu familia y amigos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center max-w-3xl mx-auto">
          {/* QR Code */}
          <div className="share-reveal flex flex-col items-center gap-5">
            <div
              className="p-5 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.97)",
                boxShadow: "0 0 60px rgba(200,169,81,0.15), 0 20px 60px rgba(0,0,0,0.4)",
              }}
            >
              <QRCodeSVG
                value={qrUrl}
                size={200}
                bgColor="transparent"
                fgColor="#0a1628"
                level="M"
                style={{ display: "block" }}
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-white">{candidate.name}</p>
              <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-body-var)" }}>
                Escanea y accede a la propuesta completa
              </p>
            </div>
          </div>

          {/* Botones de share */}
          <div className="share-reveal flex flex-col gap-4">
            <p className="text-sm font-medium mb-1" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body-var)" }}>
              Compartir en redes
            </p>

            {shareLinks.map((s) => (
              <a
                key={s.id}
                href={s.getUrl(qrUrl, candidate.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-5 py-4 rounded-xl font-medium text-sm transition-all duration-200 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.8)",
                  fontFamily: "var(--font-body-var)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${s.color}55`;
                  (e.currentTarget as HTMLElement).style.background = `${s.color}12`;
                  (e.currentTarget as HTMLElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                  (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.8)";
                }}
              >
                <span style={{ color: s.color }}>{s.icon}</span>
                Compartir en {s.label}
              </a>
            ))}

            {/* Copy link */}
            <button
              onClick={handleCopy}
              className="flex items-center gap-4 px-5 py-4 rounded-xl font-medium text-sm transition-all duration-250 text-left active:scale-98 cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${copied ? "rgba(200,169,81,0.5)" : "rgba(255,255,255,0.08)"}`,
                color: copied ? "var(--color-secondary)" : "rgba(255,255,255,0.8)",
                fontFamily: "var(--font-body-var)",
                width: "100%",
              }}
            >
              {copied ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: "var(--color-secondary)" }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ color: "rgba(255,255,255,0.5)" }}>
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              )}
              {copied ? "¡Enlace copiado!" : "Copiar enlace"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
