import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://osteopatasito.vercel.app"),
  title: "Bonfanti Osteopatia | Osteopata a Busnago",
  description:
    "Studio di osteopatia a Busnago presso Centro Commerciale Il Globo. Prenota una visita con Paolo Bonfanti tramite WhatsApp.",
  keywords: [
    "osteopata Busnago",
    "osteopatia Busnago",
    "Bonfanti Osteopatia",
    "Centro Commerciale Il Globo",
    "mal di schiena Busnago",
    "cervicale Busnago",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bonfanti Osteopatia | Osteopata a Busnago",
    description:
      "Osteopatia a Busnago per chi convive con dolore, rigidità o limitazioni nei movimenti.",
    url: "https://osteopatasito.vercel.app/",
    siteName: "Bonfanti Osteopatia",
    locale: "it_IT",
    type: "website",
  },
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
