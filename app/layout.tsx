import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITIO = process.env.NEXT_PUBLIC_SITE_URL
  || "https://demo-aiagents-ecommerce-institute.vercel.app";

const TITULO = "Demo Day – Agentes de AI | eCommerce Institute";
const DESCRIPCION =
  "Evaluación en vivo con IA: los indicadores oficiales moviéndose en tiempo real mientras cada alumno presenta.";

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: { default: TITULO, template: "%s · Demo Day eCI" },
  description: DESCRIPCION,
  openGraph: {
    type: "website",
    siteName: "eCommerce Institute",
    locale: "es_419",
    title: TITULO,
    description: DESCRIPCION,
    url: SITIO,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070810",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
