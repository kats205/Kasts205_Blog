"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function GlobalNav() {
  const pathname = usePathname();
  const [lang, setLang] = useState<"VI" | "EN">("VI");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    setLang((prev) => (prev === "VI" ? "EN" : "VI"));
  };

  const navLinks = [
    { label: lang === "VI" ? "TRANG CHỦ" : "HOME", href: "/" },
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
              className={`lang-toggle ${lang === "EN" ? "is-en" : ""}`}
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
              GitHub &nearr;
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
              className={`lang-toggle ${lang === "EN" ? "is-en" : ""} lang-toggle-mobile`}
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
              GitHub &nearr;
            </a>
          </div>
        </div>
      )}
    </>
  );
}
