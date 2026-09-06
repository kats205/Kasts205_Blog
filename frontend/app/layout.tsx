import type { Metadata } from "next";
import { Playfair_Display, Geist, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import GlobalNav from "@/components/layout/GlobalNav";
import Footer from "@/components/layout/Footer";
import LocalePageTransition from "@/components/layout/LocalePageTransition";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { Agentation } from "agentation";

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-playfair",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin", "vietnamese"],
  variable: "--font-source-serif-4",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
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
    <html lang={locale} className={`${playfair.variable} ${geist.variable} ${sourceSerif4.variable} ${jetBrainsMono.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-screen flex flex-col antialiased">
        <NextIntlClientProvider messages={messages}>
          <GlobalNav />
          <LocalePageTransition>
            <main className="flex-1 w-full pt-24">{children}</main>
          </LocalePageTransition>
          <Footer />
          {process.env.NODE_ENV === "development" && <Agentation />}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
