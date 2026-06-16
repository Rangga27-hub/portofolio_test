import type { Metadata } from "next";
import { Fraunces, Space_Grotesk } from "next/font/google";
import Nav from "@/components/layout/Nav";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rangga — Fullstack Engineer, ML Practitioner & Software Founder",
  description:
    "Personal portfolio of Rangga — building production web apps, deploying ML models, and scaling TymiY as a SaaS founder.",
  openGraph: {
    title: "Rangga — Fullstack Engineer, ML Practitioner & Software Founder",
    description:
      "Personal portfolio of Rangga — building production web apps, deploying ML models, and scaling TymiY as a SaaS founder.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${spaceGrotesk.variable}`}>
      <body>
        {/* Fixed luminous gradient-mesh — persists behind all sections */}
        <div
          className="fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Cool grey-violet base */}
          <div className="absolute inset-0" style={{ background: "#A8A4B8" }} />
          {/* Deep cool centre-left */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 88% 88%, rgba(142,138,160,0.65) 0%, transparent 60%)",
            }}
          />
          {/* Pale lavender lift — upper right */}
          <div
            className="absolute inset-0 mesh-animate"
            style={{
              background:
                "radial-gradient(ellipse 75% 65% at 82% 8%, rgba(214,210,222,0.85) 0%, transparent 65%)",
              animation: "coolDrift 40s ease-in-out infinite",
            }}
          />
          {/* Warm peach bloom — lower left, the signature warm corner */}
          <div
            className="absolute inset-0 mesh-animate"
            style={{
              background:
                "radial-gradient(ellipse 62% 55% at 14% 83%, rgba(232,196,160,0.92) 0%, transparent 58%)",
              animation: "warmBloom 32s ease-in-out infinite",
            }}
          />
          {/* Warm coral core inside the peach bloom */}
          <div
            className="absolute inset-0 mesh-animate"
            style={{
              background:
                "radial-gradient(ellipse 40% 38% at 18% 88%, rgba(224,155,125,0.62) 0%, transparent 48%)",
              animation: "warmBloom 28s ease-in-out infinite reverse",
            }}
          />
        </div>

        <Nav />
        {children}
      </body>
    </html>
  );
}
