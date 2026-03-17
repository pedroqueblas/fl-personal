import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Personal Trainer de Elite | FL DARK",
  description:
    "Landing page premium em dark mode para personal trainer de elite, focada em alta conversão e performance.",
  applicationName: "FL DARK",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={[
          geistSans.variable,
          geistMono.variable,
          "min-h-dvh bg-black text-zinc-100 antialiased selection:bg-purple-600/35 selection:text-zinc-50",
        ].join(" ")}
      >
        {children}
      </body>
    </html>
  );
}
