"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface FadeInRiseUpProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  ease?: string;
}

export default function FadeInRiseUp({
  children,
  className = "",
  duration = 1.2,
  delay = 0,
  yOffset = 40,
  ease = "power3.out",
}: FadeInRiseUpProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = containerRef.current;
      if (!element) return;



      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: yOffset,
        },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease,
          force3D: true,
          clearProps: "transform",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            toggleActions: "play reverse play reverse",
            invalidateOnRefresh: true,
          },
        }
      );
    },
    {
      scope: containerRef,
      dependencies: [duration, delay, yOffset, ease],
    }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
