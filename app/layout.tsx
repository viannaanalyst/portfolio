import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/content/data";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

const title = `${profile.name} · ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://gabrielvianna.vercel.app"),
  title,
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: profile.description,
    type: "website",
    locale: "pt_BR",
    siteName: profile.name,
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${profile.name} · Dados & Automação` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${geistMono.variable}`}>
      {/* "intro" segura as animações do hero até a abertura terminar (components/Intro.tsx) */}
      <body className="intro">
        <noscript>
          <style>{"#intro{display:none}body.intro .in{animation-play-state:running}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
