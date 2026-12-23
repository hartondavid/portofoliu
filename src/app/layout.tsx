import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { persoana } from "@/site";
import "./globals.css";

const font = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font", display: "swap" });

export const metadata: Metadata = {
  title: `${persoana.nume}, clipuri scurte de produs`,
  description: "Clipuri scurte de produs, de la idee la montaj, realizate cu imagini generate cu AI.",
};

export const viewport: Viewport = { themeColor: "#e5a823" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
