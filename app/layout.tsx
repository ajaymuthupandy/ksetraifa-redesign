import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kshetra Institute of Fine Arts | Bharatanatyam Training",
  description:
    "Kshetra Institute of Fine Arts (KIFA) promotes the traditional Kalakshetra style of Bharatanatyam and training in Carnatic vocal, veena, drawing and classical fusion.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
