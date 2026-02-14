import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const heading = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading"
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Arbi Fitness | 101% Dedication",
  description:
    "Professional personal training portfolio for Arbi Uayan featuring online and in-person coaching in Cainta, Rizal."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="[font-family:var(--font-body)] text-slate-200 antialiased">
        <div className="relative min-h-screen overflow-x-clip bg-slate-950">
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute -left-24 top-0 h-96 w-96 animate-pulse-glow rounded-full bg-brand-500/20 blur-3xl" />
            <div className="absolute -right-24 bottom-12 h-96 w-96 animate-pulse-glow rounded-full bg-brand-700/25 blur-3xl" />
          </div>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}


