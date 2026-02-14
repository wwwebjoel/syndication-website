import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Apex Capital Group | Apartment Syndication & Passive Real Estate Investing",
  description:
    "Join 400+ accredited investors earning passive income through institutional-quality multifamily real estate investments. $150M+ in assets under management.",
  keywords: [
    "apartment syndication",
    "passive real estate investing",
    "multifamily investing",
    "accredited investor",
    "real estate syndication",
    "passive income",
  ],
  openGraph: {
    title: "Apex Capital Group | Build Wealth Through Apartment Investing",
    description:
      "Institutional-quality multifamily investments for accredited investors. 25%+ avg IRR. $150M+ AUM.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
