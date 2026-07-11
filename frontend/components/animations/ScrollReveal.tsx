"use client";

import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  delay?: number;
  duration?: number;
  scale?: number;
}

export default function ScrollReveal({
  children,
  className = "",
  direction = "up",
  distance = 24,
  delay = 0,
  duration = 0.8,
  scale = 1.0,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      if (prefersReducedMotion) {
        gsap.set(containerRef.current, { x: 0, y: 0, opacity: 1, scale: 1 });
        return;
      }

      const xStart = direction === "left" ? distance : direction === "right" ? -distance : 0;
      const yStart = direction === "up" ? distance : direction === "down" ? -distance : 0;

      gsap.fromTo(
        containerRef.current,
        {
          x: xStart,
          y: yStart,
          opacity: 0,
          scale: scale,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration: duration,
          delay: delay,
          ease: "cubic-bezier(0.32, 0.72, 0, 1)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, direction, distance, delay, duration, scale] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
