import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://osteopatasito.vercel.app"),
  title: "Bonfanti Osteopatia | Osteopata a Busnago",
  description:
    "Studio di osteopatia a Busnago (MB) con Paolo Bonfanti, presso Centro Commerciale Il Globo. Prenota una visita tramite WhatsApp.",
  keywords: [
    "osteopata Busnago",
    "osteopatia Busnago",
    "Bonfanti Osteopatia",
    "mal di schiena Busnago",
    "cervicale Busnago",
    "Centro Commerciale Il Globo",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bonfanti Osteopatia | Osteopata a Busnago",
    description:
      "Osteopatia per chi convive con dolore, rigidità o limitazioni nei movimenti. Studio a Busnago presso Il Globo.",
    url: "https://osteopatasito.vercel.app/",
    siteName: "Bonfanti Osteopatia",
    images: [
      {
        url: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Bonfanti Osteopatia a Busnago",
      },
    ],
    locale: "it_IT",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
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
