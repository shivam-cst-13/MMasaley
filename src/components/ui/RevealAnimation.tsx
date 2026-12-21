"use client";

import { useRef, type ReactNode } from "react";
import {
  EASE,
  MOTION_OK,
  MOTION_OK_DESKTOP,
  gsap,
  useGSAP,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

type RevealAnimationProps = {
  children: ReactNode;
  className?: string;
  /** CSS selector (inside this wrapper) for children to stagger. Omit to animate the wrapper itself. */
  selector?: string;
  y?: number;
  x?: number;
  delay?: number;
  stagger?: number;
  start?: string;
};

/**
 * Scroll-triggered entrance. Content is fully visible in the server HTML, and
 * stays visible if JavaScript fails or the visitor prefers reduced motion.
 */
export function RevealAnimation({
  children,
  className,
  selector,
  y = 28,
  x = 0,
  delay = 0,
  stagger = 0.12,
  start = "top 85%",
}: RevealAnimationProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = selector
          ? gsap.utils.toArray<HTMLElement>(selector, root)
          : [root];
        if (!targets.length) return;
        gsap.from(targets, {
          y,
          x,
          opacity: 0,
          duration: 0.9,
          delay,
          stagger,
          ease: EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start, once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Percent of the layer height to travel either way (keep <= 8). */
  amount?: number;
};

/**
 * Gentle scroll parallax for an image inside an `overflow-hidden relative`
 * frame. Desktop + motion-allowed only. The layer is oversized so no edge shows.
 */
export function Parallax({ children, className, amount = 7 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const layer = ref.current;
      if (!layer?.parentElement) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK_DESKTOP, () => {
        gsap.fromTo(
          layer,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: layer.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={cn("absolute inset-x-0 -top-[10%] h-[120%]", className)}
    >
      {children}
    </div>
  );
}
