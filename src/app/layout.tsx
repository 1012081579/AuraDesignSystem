import type { Metadata } from "next";
import { Archivo_Black, Outfit } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const archivoBlack = Archivo_Black({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-aura-heading",
  weight: "400",
});

const outfit = Outfit({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-aura-text",
});

export const metadata: Metadata = {
  title: "Aura Design System",
  description:
    "Color tokens, typography tokens, component previews, and usage guidelines for Aura Design.",
  icons: {
    icon: [{ url: "/aura_logo.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/aura_logo.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${archivoBlack.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
