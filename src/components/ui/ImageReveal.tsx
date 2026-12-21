"use client";

/**
 * ImageReveal — scroll-triggered clip-path entrance for images.
 *
 * Wraps any child in an overflow:hidden container and animates
 * clipPath from closed to open as the element enters the viewport.
 */

import { useRef, type ReactNode } from "react";
import { EASE, MOTION_OK, MOTION_OK_DESKTOP, gsap, useGSAP } from "@/lib/animations";
import { cn } from "@/lib/utils";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  delay?: number;
  start?: string;
  once?: boolean;
  parallax?: boolean;
  parallaxAmount?: number;
};

export function ImageReveal({
  children,
  className,
  direction = "up",
  duration = 1.1,
  delay = 0,
  start = "top 88%",
  once = true,
  parallax = false,
  parallaxAmount = 7,
}: ImageRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const clipClosed: Record<string, string> = {
    up: "inset(100% 0% 0% 0%)",
    down: "inset(0% 0% 100% 0%)",
    left: "inset(0% 100% 0% 0%)",
    right: "inset(0% 0% 0% 100%)",
  };
  const clipOpen = "inset(0% 0% 0% 0%)";

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const inner = innerRef.current;
      if (!wrapper) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // Clip-path reveal on the wrapper
        gsap.from(wrapper, {
          clipPath: clipClosed[direction],
          duration,
          delay,
          ease: EASE.outStrong,
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: wrapper,
            start,
            once,
            invalidateOnRefresh: true,
          },
        });

        // Optional subtle zoom inside the reveal
        gsap.from(inner ?? wrapper.firstElementChild, {
          scale: 1.06,
          duration: duration + 0.3,
          delay,
          ease: EASE.soft,
          clearProps: "transform",
          scrollTrigger: {
            trigger: wrapper,
            start,
            once,
            invalidateOnRefresh: true,
          },
        });
      });

      // Parallax (desktop only)
      if (parallax && inner) {
        mm.add(MOTION_OK_DESKTOP, () => {
          gsap.fromTo(
            inner,
            { yPercent: -parallaxAmount },
            {
              yPercent: parallaxAmount,
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      }

      return () => mm.revert();
    },
    { scope: wrapperRef },
  );

  return (
    <div
      ref={wrapperRef}
      className={cn("overflow-hidden", className)}
      style={{ clipPath: clipOpen }}
    >
      <div ref={innerRef} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
