import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import BackLink from "@/components/BackLink";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Elizabeth Maina | Stackora Labs",
  description: "Elizabeth Maina is a full-stack developer in Nairobi, Kenya, building websites, online stores, and business systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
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
