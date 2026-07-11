import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#ffffff] border-t border-[#e4e4e7] py-24 text-center">
      <div className="mx-auto max-w-5xl px-6">
        {/* Massive Editorial Serif CTA (CuongInCloud Signature) */}
        <h2 className="font-editorial-quote text-[#09090b] mb-4 text-3xl md:text-4xl">
          Let&rsquo;s Build Together.
        </h2>

        <p className="text-sm text-[#71717a] max-w-md mx-auto mb-10 leading-relaxed">
          Open for cloud architecture discussions, distributed systems consulting, and backend engineering collaboration.
        </p>

        {/* Action CTAs with Hierarchy */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <a
            href="mailto:npbaokhanhpro@gmail.com"
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#09090b] text-white text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition active:scale-[0.98] duration-300 text-center"
          >
            EMAIL ME
          </a>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/kats205"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold uppercase tracking-widest text-[#71717a] hover:text-[#09090b] transition duration-300"
            >
              GITHUB &nearr;
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold uppercase tracking-widest text-[#71717a] hover:text-[#09090b] transition duration-300"
            >
              LINKEDIN &nearr;
            </a>
          </div>
        </div>

        {/* Legal Fine Print */}
        <div className="border-t border-[#f4f4f5] pt-8 text-[10px] text-[#a1a1aa] uppercase tracking-widest">
          &copy; {new Date().getFullYear()} KATS205 &middot; BUILT WITH NEXT.JS &amp; ASP.NET CORE 8
        </div>
      </div>
    </footer>
  );
}
