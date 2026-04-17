import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Terminex | Professional Pest Control — North London",
  description:
    "North London's trusted pest control specialists. Same-day callouts, discreet unmarked vans, 100% satisfaction guaranteed. Call 0800 975 2736.",
  keywords:
    "pest control North London, rats mice removal, wasp nest removal, cockroach treatment, bedbug treatment, commercial pest control, emergency pest control, Islington, Camden, Hackney, Enfield",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${barlowCondensed.variable} ${dmSans.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
