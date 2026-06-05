import type { Metadata } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Bonfanti Osteopatia | Osteopata a Busnago",
  description:
    "Studio di osteopatia a Busnago presso Centro Commerciale Il Globo. Prenota una visita con Paolo Bonfanti tramite WhatsApp.",
  keywords: [
    "osteopata Busnago",
    "osteopatia Busnago",
    "Bonfanti Osteopatia",
    "mal di schiena Busnago",
    "cervicale Busnago",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
