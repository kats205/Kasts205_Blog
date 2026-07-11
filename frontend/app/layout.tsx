import type { Metadata } from "next";
import { Playfair_Display, Geist, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import GlobalNav from "@/components/layout/GlobalNav";
import Footer from "@/components/layout/Footer";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif-4",
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Kats205 — Cloud Engineer + Architect | Portfolio & Blog",
  description:
    "Designing systems that scale, elegantly and reliably. Cloud & Backend Engineer focused on ASP.NET Core microservices, distributed PostgreSQL databases, and high-performance engineering.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${playfair.variable} ${geist.variable} ${sourceSerif4.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-screen flex flex-col antialiased">
        <NextIntlClientProvider messages={messages}>
          <GlobalNav />
          <main className="flex-1 w-full pt-24 overflow-x-hidden">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
