import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import GlobalNav from "@/components/layout/GlobalNav";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kasts205 — Backend & DevOps Engineer | Portfolio & Blog",
  description:
    "Portfolio & Technical Blog of Kasts205. High-performance Backend Systems, Cloud Infrastructure, and Technical Engineering Insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`dark ${inter.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-screen flex flex-col bg-[#000000] text-[#ffffff] antialiased">
        <GlobalNav />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
