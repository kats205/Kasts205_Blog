"use client";

import React, { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";

export default function GlobalNav() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [optimisticLocale, setOptimisticLocale] = useState<string | null>(null);

  const activeLocale = optimisticLocale || locale;

  const [prevLocale, setPrevLocale] = useState(locale);

  if (locale !== prevLocale) {
    setPrevLocale(locale);
    setOptimisticLocale(null);
  }

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const toggleLang = () => {
    const nextLocale = activeLocale === "vi" ? "en" : "vi";
    setOptimisticLocale(nextLocale);
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;

    const cleanPath = pathname.replace(/^\/(vi|en)(\/|$)/, "/") || "/";
    router.replace(cleanPath, { locale: nextLocale });
  };

  const navLinks = [
    { label: activeLocale === "vi" ? "TRANG CHỦ" : "HOME", href: "/" },
    { label: "BLOG", href: "/blog" },
    { label: "PROJECTS", href: "/projects" },
  ];

  return (
    <>
      <header className="editorial-pill-nav">
        <div className="editorial-nav-inner">
          {/* Brand Monogram */}
          <Link
            href="/"
            className="editorial-nav-brand"
          >

            <span className="font-editorial-h3 text-sm tracking-tight">
              Kats205
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="editorial-nav-links">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`editorial-nav-link ${isActive ? "active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="editorial-nav-actions">
            <button
              onClick={toggleLang}
              aria-label="Toggle language"
              className={`lang-toggle ${activeLocale === "en" ? "is-en" : ""}`}
            >
              <span className="lang-toggle-circle"></span>
              <span className="lang-toggle-text">VI</span>
              <span className="lang-toggle-text">EN</span>
            </button>

            <a
              href="https://github.com/kats205"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-nav-link p-0"
            >
              GitHub ↗
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="editorial-mobile-btn"
            aria-label="Toggle Mobile Menu"
          >
            <span className={`hamburger-line ${mobileMenuOpen ? "open-1" : ""}`} />
            <span className={`hamburger-line ${mobileMenuOpen ? "open-2" : ""}`} />
            <span className={`hamburger-line ${mobileMenuOpen ? "open-3" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="editorial-mobile-menu">
          <div className="editorial-mobile-nav-links">
            {navLinks.map((item, idx) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`editorial-mobile-link ${isActive ? "active" : ""}`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="editorial-mobile-actions">
            <button
              onClick={() => {
                toggleLang();
                setMobileMenuOpen(false);
              }}
              aria-label="Toggle language"
              className={`lang-toggle ${activeLocale === "en" ? "is-en" : ""} lang-toggle-mobile`}
            >
              <span className="lang-toggle-circle"></span>
              <span className="lang-toggle-text">VI</span>
              <span className="lang-toggle-text">EN</span>
            </button>
            <a
              href="https://github.com/kats205"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-mobile-btn-action"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      )}
    </>
  );
}
