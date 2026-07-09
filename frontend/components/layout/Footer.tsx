import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#000000] py-12 text-[#7a7a7a]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex flex-col gap-1 text-center sm:text-left">
          <p className="text-sm font-medium text-[#cccccc]">Kasts205 Portfolio & Blog</p>
          <p className="text-xs">
            © {new Date().getFullYear()} Kasts205. Built with Next.js & ASP.NET Core 8.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <Link href="/blog" className="transition hover:text-white">
            Blog
          </Link>
          <Link href="/projects" className="transition hover:text-white">
            Projects
          </Link>
          <a
            href="https://github.com/kats205"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
