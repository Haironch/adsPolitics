import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { candidate } from "@/config/candidate";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import PageLoader from "@/components/layout/PageLoader";
import Noise from "@/components/ui/Noise";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-body-var",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-heading-var",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: candidate.meta.title,
  description: candidate.meta.description,
  keywords: candidate.meta.keywords,
  metadataBase: new URL(candidate.meta.siteUrl),
  openGraph: {
    title: candidate.meta.title,
    description: candidate.meta.description,
    url: candidate.meta.siteUrl,
    images: [{ url: candidate.meta.ogImage }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: candidate.meta.title,
    description: candidate.meta.description,
    images: [candidate.meta.ogImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${bebasNeue.variable}`}>
      <body className="antialiased overflow-x-hidden" style={{ fontFamily: "var(--font-body-var)" }}>
        <PageLoader />
        <Noise opacity={0.035} />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <Analytics />
      </body>
    </html>
  );
}
