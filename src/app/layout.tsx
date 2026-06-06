import type { Metadata } from "next";
import { Geist_Mono, Playfair_Display, Source_Sans_3 } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EduAdapta — Adapta cualquier texto para tus estudiantes",
    template: "%s · EduAdapta",
  },
  description:
    "Pega un texto y obtené en segundos una versión adaptada al nivel de tus estudiantes, con preguntas de comprensión y conceptos clave. Gratis, sin configuración.",
  applicationName: "EduAdapta",
  keywords: [
    "educación",
    "adaptar textos",
    "comprensión lectora",
    "docentes",
    "IA educativa",
  ],
  openGraph: {
    title: "EduAdapta — Adapta cualquier texto para tus estudiantes",
    description:
      "Versiones de cualquier texto adaptadas al nivel de tus estudiantes, en segundos. Gratis.",
    type: "website",
    locale: "es",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${sourceSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
