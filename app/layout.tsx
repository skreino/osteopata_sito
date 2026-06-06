import type { Metadata } from "next";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
