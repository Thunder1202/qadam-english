import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Onest } from "next/font/google";
import { DemoBanner } from "@/components/DemoBanner";
import { TelegramBridge } from "@/components/TelegramBridge";
import { themeBootScript } from "@/lib/theme";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin", "latin-ext"], axes: ["wdth", "opsz"] });
const body = Onest({ variable: "--font-body", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Qadam English",
  description: "Free English course for Uzbek-speaking students · Oʻzbek oʻquvchilari uchun bepul ingliz tili kursi",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeBootScript }} /></head>
      <body>
        <DemoBanner />
        <TelegramBridge />
        {children}
      </body>
    </html>
  );
}
