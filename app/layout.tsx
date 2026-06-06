import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bonfanti Osteopatia | Osteopata a Busnago",
  description: "Sito in lavorazione per Bonfanti Osteopatia.",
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
