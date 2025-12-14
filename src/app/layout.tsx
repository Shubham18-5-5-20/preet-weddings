import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Preet Weddings & Events | Best Wedding Planner in Chandigarh",
  description: "From dream weddings to flawless celebrations. The most trusted luxury wedding planner and decorator in Chandigarh & Mohali. Call +91-9988933337.",
  keywords: ["Wedding Planner Chandigarh", "Event Management Mohali", "Luxury Weddings India", "Preet Weddings"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
