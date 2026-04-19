import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stargaze — An email when the sky's actually worth driving to.",
  description:
    "Enter your postcode once. We email you only when tonight or tomorrow night scores 8+/10 for stargazing near you — combining Met Office cloud cover, moon phase, humidity, and your nearest Bortle-2 or darker site.",
  openGraph: {
    title: "Stargaze",
    description:
      "An email when the sky's actually worth driving to. For UK stargazers within driving distance of a Dark Sky Reserve.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
