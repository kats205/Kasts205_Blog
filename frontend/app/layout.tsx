import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import GlobalNav from "@/components/layout/GlobalNav";
import Footer from "@/components/layout/Footer";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} className={`dark ${inter.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-screen flex flex-col bg-[#000000] text-[#ffffff] antialiased">
        <NextIntlClientProvider messages={messages}>
          <GlobalNav />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
