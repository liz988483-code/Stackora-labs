import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import BackLink from "@/components/BackLink";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter-Variable-Latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});
const space = localFont({
  src: "./fonts/SpaceGrotesk-Variable-Latin.woff2",
  weight: "300 700",
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elizabeth Maina | Stackora Labs",
  description: "Elizabeth Maina is a full-stack developer in Nairobi, Kenya, building websites, online stores, and business systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${space.variable}`}>
      <body className="antialiased">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Navbar />
          <main><BackLink />{children}</main>
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
