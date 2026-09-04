import React from "react";
import FadeInRiseUp from "@/components/animations/FadeInRiseUp";

export default function Footer() {
  return (
    <footer className="site-footer w-full text-center">
      <FadeInRiseUp className="mx-auto max-w-6xl px-6" yOffset={24}>
        <div className="site-footer-intro">
          <h2 className="site-footer-title font-editorial-quote">
          Let&rsquo;s Build Together.
          </h2>

          <p className="site-footer-description">
          Open for cloud architecture discussions, distributed systems consulting, and backend engineering collaboration.
          </p>
        </div>

        <div className="site-footer-actions">
          <div className="site-footer-links">
            <a
              href="https://github.com/kats205"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-link"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="site-footer-link-icon" fill="currentColor">
                <path d="M12 .7a11.3 11.3 0 0 0-3.57 22.02c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.12 1.15a10.83 10.83 0 0 1 5.68 0c2.16-1.46 3.11-1.15 3.11-1.15.62 1.55.23 2.7.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.04.76 2.1v3.13c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .7Z" />
              </svg>
              GITHUB ↗
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-link"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="site-footer-link-icon" fill="currentColor">
                <path d="M5.2 3.5A2.2 2.2 0 1 1 5.2 7.9a2.2 2.2 0 0 1 0-4.4ZM3.3 9.5h3.8v11H3.3v-11Zm6.2 0h3.6V11h.05c.5-.93 1.72-1.9 3.55-1.9 3.8 0 4.5 2.5 4.5 5.76v5.64h-3.8v-5c0-1.2-.02-2.75-1.67-2.75-1.67 0-1.93 1.3-1.93 2.66v5.09H9.5v-11Z" />
              </svg>
              LINKEDIN ↗
            </a>
          </div>

          <a
            href="mailto:npbaokhanhpro@gmail.com"
            className="site-footer-primary"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="site-footer-link-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m3 6 9 7 9-7" />
              <rect x="3" y="5" width="18" height="14" rx="1.5" />
            </svg>
            EMAIL ME
          </a>
        </div>

      </FadeInRiseUp>
    </footer>
  );
}
