"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

interface HeroGsapProps {
  text: string;
  className?: string;
}

export default function HeroGsap({ text, className = "" }: HeroGsapProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const chars = containerRef.current?.querySelectorAll(".char-span");
      if (!chars || chars.length === 0) return;

      // Animate characters sliding up and fading in
      gsap.fromTo(
        chars,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.05,
          ease: "cubic-bezier(0.32, 0.72, 0, 1)",
          delay: 0.2,
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <h1 ref={containerRef} className={`${className} flex flex-wrap justify-center select-none overflow-hidden py-1`}>
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="char-span inline-block origin-bottom transition-all duration-300 hover:scale-110"
          style={{ whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char}
        </span>
      ))}
    </h1>
  );
}
