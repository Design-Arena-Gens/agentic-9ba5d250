import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Atomy Network Blueprint",
  description:
    "Modelo de negocio integral inspirado en Atomy para comercializar productos y construir una red de distribución sólida.",
  metadataBase: new URL("https://agentic-9ba5d250.vercel.app"),
  openGraph: {
    title: "Atomy Network Blueprint",
    description:
      "Estrategia integral para distribuir productos Atomy y activar campañas efectivas de reclutamiento.",
    url: "https://agentic-9ba5d250.vercel.app",
    siteName: "Atomy Network Blueprint",
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${poppins.variable} ${inter.variable}`}>
      <body className="bg-slate-950 text-slate-50 antialiased">{children}</body>
    </html>
  );
}
