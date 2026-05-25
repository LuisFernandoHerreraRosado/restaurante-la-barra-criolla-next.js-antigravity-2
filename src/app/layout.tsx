import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "La Barra Criolla | Gastronomía Local y Fusión Tradicional",
  description: "Restaurante especializado en gastronomía local y fusión. Deliciosos almuerzos ejecutivos, platos a la carta elaborados con insumos frescos del día, servicio en salón y delivery rápido a oficinas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-dark selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}

