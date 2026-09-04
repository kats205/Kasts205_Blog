"use client";

import React, { useRef } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function LocalePageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = useLocale();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      // Skip transition on initial render so first load is clean
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // 1. Top progress accent line (1.1s clear cinematic sweep)
      if (barRef.current) {
        gsap.fromTo(
          barRef.current,
          { scaleX: 0, opacity: 1 },
          {
            scaleX: 1,
            opacity: 0,
            duration: prefersReducedMotion ? 0.2 : 1.1,
            ease: "power3.inOut",
            transformOrigin: "left center",
          }
        );
      }

      // 2. Full-page content cinematic editorial reveal (1.1s deliberate pacing)
      gsap.fromTo(
        containerRef.current,
        {
          opacity: 0,
          y: prefersReducedMotion ? 0 : 45,
          filter: prefersReducedMotion ? "blur(0px)" : "blur(14px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: prefersReducedMotion ? 0.3 : 1.1,
          ease: "power3.out",
          clearProps: "filter,transform",
        }
      );
    },
    {
      scope: rootRef,
      dependencies: [pathname, locale],
      revertOnUpdate: true,
    }
  );

  return (
    <div ref={rootRef} className="w-full relative">
      {/* Top Sweep Progress Line */}
      <div
        ref={barRef}
        className="fixed top-0 left-0 right-0 h-[3px] bg-black dark:bg-white z-50 pointer-events-none scale-x-0 will-change-transform"
      />

      {/* Main Page Content Container */}
      <div ref={containerRef} className="w-full">
        {children}
      </div>
    </div>
  );
}
