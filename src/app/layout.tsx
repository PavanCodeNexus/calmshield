import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "CalmShield — Digital Arrest & Fake Police Scam Helper",
  description:
    "Spot digital arrest, fake CBI, police, and customs scams in seconds. Built for scared, non-tech-savvy users.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-[#EFF6FF] text-slate-900 antialiased selection:bg-blue-200 selection:text-blue-950">
        {children}
      </body>
    </html>
  );
}
