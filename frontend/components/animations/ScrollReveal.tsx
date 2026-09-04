"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  delay?: number;
  duration?: number;
  scale?: number;
  staggerSelector?: string;
  stagger?: number;
  staticRender?: boolean;
}

export default function ScrollReveal({
  children,
  className = "",
  direction = "up",
  distance = 32,
  delay = 0,
  duration = 0.85,
  scale = 1.0,
  staggerSelector,
  stagger = 0.08,
  staticRender = false,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;
      if (staticRender) return;

      const xStart = direction === "left" ? distance : direction === "right" ? -distance : 0;
      const yStart = direction === "up" ? distance : direction === "down" ? -distance : 0;

      const rect = container.getBoundingClientRect();
      const isAboveFold = rect.top < window.innerHeight * 0.85;

      const targets = staggerSelector ? container.querySelectorAll(staggerSelector) : container;

      if (isAboveFold) {
        // Element is in viewport on page load: play entrance animation immediately with delay
        gsap.fromTo(
          targets,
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
            stagger: staggerSelector ? stagger : 0,
            ease: "power3.out",
            force3D: true,
          }
        );
      } else {
        // Element is below the fold: animate when scrolled into view
        gsap.fromTo(
          targets,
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
            stagger: staggerSelector ? stagger : 0,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: container,
              start: "top 88%",
              toggleActions: "play none none none",
              once: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    },
    {
      scope: containerRef,
      dependencies: [direction, distance, delay, duration, scale, staggerSelector, stagger, staticRender],
    }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
