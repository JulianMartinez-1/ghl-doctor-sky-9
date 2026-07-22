import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRSKY Dental Clinic & Laboratory | Diseño de Sonrisa Premium en Medellín",
  description: "En DRSKY transformamos sonrisas desde el arte, la precisión y la estética avanzada. Diseño de sonrisa, rehabilitación oral, alineadores dentales y laboratorio propio en Medellín.",
  openGraph: {
    title: "DRSKY Dental Clinic & Laboratory | Diseño de Sonrisa Premium en Medellín",
    description: "En DRSKY transformamos sonrisas desde el arte, la precisión y la estética avanzada. Diseño de sonrisa, rehabilitación oral, alineadores dentales y laboratorio propio en Medellín.",
    images: ["https://vibe.filesafe.space/1783445141995935831/assets/c5e069ce-0d04-4228-bb81-63d8faf764cd.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head dangerouslySetInnerHTML={{ __html: "" }} />
      <body className="antialiased">{children}</body>
    </html>
  );
}
