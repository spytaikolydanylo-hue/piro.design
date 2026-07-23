import type { Metadata } from "next";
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
  title: "PIRO DESIGN — Interior Design & 3D Visualization",
  description:
    "PIRO DESIGN is a portfolio by Danylo Danylov specializing in interior design, 3D visualization, architectural visualization and digital experiences.",
  keywords: [
    "PIRO DESIGN",
    "Danylo Danylov",
    "interior design",
    "3D visualization",
    "architectural visualization",
    "interior designer",
  ],
  authors: [{ name: "Danylo Danylov" }],
  creator: "Danylo Danylov",
  verification: {
    google: "U4lzSOkOerprOdDJfybwVh64uDTBa5eDh1jEmULSvtI />",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full text-[#1c1914]">{children}</body>
    </html>
  );
}
