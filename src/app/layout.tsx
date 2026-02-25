import type { Viewport } from "next";
import { Sofia_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { cn } from "@/utils";
import Header from "@/components/header";
import Footer from "@/components/footer";

const sofia = Sofia_Sans({
  variable: "--font-roboto",
  subsets: ["latin", "cyrillic", "greek"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#000000" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { color: "#000000" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(`antialiased relative min-h-screen`, sofia.className)}
      >
        <Header />
        <Analytics />
        {children}
        <Footer />
      </body>
      {/* <GoogleAnalytics gaId="AW-17146472791" /> */}
    </html>
  );
}
