"use client";

/**
 * WordReveal — premium scroll-triggered word-by-word text reveal.
 *
 * Usage:
 *   <WordReveal as="h2" className="display-section" once>
 *     Discover Our Collections
 *   </WordReveal>
 *
 * Content stays fully readable if JS is disabled or reduced-motion is active.
 */

import { useRef, type ElementType, type ReactNode } from "react";
import { EASE, MOTION_OK, gsap, useGSAP } from "@/lib/animations";
import { cn } from "@/lib/utils";

type WordRevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  stagger?: number;
  duration?: number;
  yPercent?: number;
  start?: string;
  once?: boolean;
  id?: string;
};

export function WordReveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  stagger = 0.085,
  duration = 0.78,
  yPercent = 108,
  start = "top 88%",
  once = true,
  id,
}: WordRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // Split the text content into word spans
        const originalHTML = el.innerHTML;
        const text = el.textContent ?? "";

        // Build word-wrapped HTML preserving element integrity
        const words = text.trim().split(/\s+/);
        const wrappedHTML = words
          .map(
            (word) =>
              `<span class="wrev-mask" style="display:inline-block;overflow:hidden;vertical-align:bottom"><span class="wrev-word" style="display:inline-block">${word}</span></span>`,
          )
          .join(" ");

        el.innerHTML = wrappedHTML;

        const wordEls = el.querySelectorAll<HTMLElement>(".wrev-word");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start,
            once,
            invalidateOnRefresh: true,
          },
          delay,
        });

        tl.from(wordEls, {
          yPercent,
          opacity: 0,
          duration,
          stagger,
          ease: EASE.outStrong,
          clearProps: "transform,opacity",
        });

        return () => {
          tl.kill();
          el.innerHTML = originalHTML;
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={cn("word-reveal-host", className)}>
      {children}
    </Tag>
  );
}

/**
 * LineReveal — reveals a whole text node with a masked upward entrance.
 * Good for body copy paragraphs.
 */
type LineRevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  duration?: number;
  y?: number;
  start?: string;
  once?: boolean;
};

export function LineReveal({
  children,
  className,
  as: Tag = "p",
  delay = 0,
  duration = 0.9,
  y = 24,
  start = "top 90%",
  once = true,
}: LineRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.from(el, {
          y,
          opacity: 0,
          duration,
          delay,
          ease: EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start, once, invalidateOnRefresh: true },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
