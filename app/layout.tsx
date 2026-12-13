import type { Metadata } from "next";
import { themeInitializationScript } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mote Donde La Tia Nena | Mote con huesillo en Maipú",
  description:
    "Tu pausa más chilena en Plaza Arica, cerca de Maipú, Santiago. Conoce nuestros tamaños y visítanos de lunes a domingo, de 11:00 a 19:00.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" suppressHydrationWarning>
      <head>
        <script
          id="theme-initialization"
          dangerouslySetInnerHTML={{ __html: themeInitializationScript }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
