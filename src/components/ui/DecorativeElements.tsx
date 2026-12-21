"use client";

import { useRef, type ReactNode } from "react";
import { EASE, MOTION_OK_TABLET, gsap, useGSAP } from "@/lib/animations";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Original, lightweight line-art. All purely decorative (aria-hidden).
   ------------------------------------------------------------------ */

type SvgProps = { className?: string };

/** Tiny wavy gold line with a leaf — sits under the hero CTAs. */
export function BotanicalLine({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 160 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path
        pathLength={1}
        strokeDasharray={1}
        d="M2 14 C 20 4, 36 24, 56 14 S 94 4, 114 14 S 146 22, 158 12"
      />
      <path pathLength={1} strokeDasharray={1} d="M76 12 q 4 -9 11 -9 q -2 9 -11 9z" />
    </svg>
  );
}

/** A slender stem with paired leaves. */
export function LeafSprig({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M60 196 C 50 140, 72 90, 60 8" />
      <path d="M57 150 C 30 142, 20 120, 22 104 C 46 108, 58 128, 57 150Z" />
      <path d="M62 120 C 90 114, 102 92, 100 76 C 76 80, 62 98, 62 120Z" />
      <path d="M58 86 C 34 80, 26 62, 28 48 C 48 52, 58 68, 58 86Z" />
      <path d="M61 56 C 82 50, 92 34, 90 22 C 72 26, 61 40, 61 56Z" />
    </svg>
  );
}

/** Eight-petal medallion with concentric rings. */
export function OrnamentRing({ className }: SvgProps) {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
    >
      <circle cx="60" cy="60" r="57" />
      <circle cx="60" cy="60" r="47" strokeDasharray="2 5" />
      <circle cx="60" cy="60" r="5" />
      {petals.map((angle) => (
        <ellipse
          key={angle}
          cx="60"
          cy="34"
          rx="7"
          ry="20"
          transform={`rotate(${angle} 60 60)`}
        />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------
   Gentle floating wrapper — background decoration only.
   ------------------------------------------------------------------ */

type FloatingOrnamentProps = {
  children: ReactNode;
  className?: string;
  distance?: number;
  rotation?: number;
  duration?: number;
};

export function FloatingOrnament({
  children,
  className,
  distance = 10,
  rotation = 0,
  duration = 6,
}: FloatingOrnamentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      // Skipped on phones and for reduced-motion visitors.
      mm.add(MOTION_OK_TABLET, () => {
        gsap.to(el, {
          y: -distance,
          rotation,
          duration,
          ease: EASE.float,
          yoyo: true,
          repeat: -1,
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute hidden md:block", className)}
    >
      {children}
    </div>
  );
}
