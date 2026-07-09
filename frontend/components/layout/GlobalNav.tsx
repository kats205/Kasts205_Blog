"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function GlobalNav() {
  const pathname = usePathname();
  const [lang, setLang] = useState<"VI" | "EN">("VI");

  const toggleLang = () => {
    setLang((prev) => (prev === "VI" ? "EN" : "VI"));
  };

  const navLinks = [
    { label: lang === "VI" ? "Trang chủ" : "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: "Projects", href: "/projects" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-navbar">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Brand Logo / Monogram */}
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0066cc] text-sm font-bold text-white">
            K
          </span>
          <span>Kasts205</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-[#cccccc] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions right */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-[#cccccc] transition hover:border-white/30 hover:text-white"
          >
            {lang} / {lang === "VI" ? "EN" : "VI"}
          </button>

          {/* GitHub Icon Link */}
          <a
            href="https://github.com/kats205"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#cccccc] transition hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
