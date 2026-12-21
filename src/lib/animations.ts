import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register once; every animated component imports from here.
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export { gsap, ScrollTrigger, useGSAP };

/** Animations only run when the visitor has not asked for reduced motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_OK_TABLET =
  "(prefers-reduced-motion: no-preference) and (min-width: 768px)";
export const MOTION_OK_DESKTOP =
  "(prefers-reduced-motion: no-preference) and (min-width: 1024px)";

export const EASE = {
  out: "power3.out",
  outStrong: "power4.out",
  soft: "power2.out",
  float: "sine.inOut",
  inOut: "power2.inOut",
} as const;

/**
 * Splits a string into an array of word-span elements for stagger animation.
 * Returns the split words as an array and a cleanup function.
 */
export function splitIntoWords(element: Element): {
  words: HTMLElement[];
  restore: () => void;
} {
  const original = element.innerHTML;
  const text = element.textContent ?? "";
  const wordEls: HTMLElement[] = [];

  const html = text
    .split(/(\s+)/)
    .map((chunk) => {
      if (/^\s+$/.test(chunk)) return chunk;
      const span = document.createElement("span");
      span.className = "word-unit";
      span.style.display = "inline-block";
      span.style.overflow = "hidden";
      span.textContent = chunk;
      wordEls.push(span);
      return span.outerHTML;
    })
    .join("");

  element.innerHTML = html;
  const words = Array.from(element.querySelectorAll<HTMLElement>(".word-unit"));

  return {
    words,
    restore: () => {
      element.innerHTML = original;
    },
  };
}

/**
 * Splits a string into individual character spans for per-char animation.
 */
export function splitIntoChars(element: Element): {
  chars: HTMLElement[];
  restore: () => void;
} {
  const original = element.innerHTML;
  const text = element.textContent ?? "";

  const html = text
    .split("")
    .map((char) => {
      if (char === " ") return " ";
      const span = document.createElement("span");
      span.className = "char-unit";
      span.style.display = "inline-block";
      span.textContent = char;
      return span.outerHTML;
    })
    .join("");

  element.innerHTML = html;
  const chars = Array.from(
    element.querySelectorAll<HTMLElement>(".char-unit"),
  );

  return {
    chars,
    restore: () => {
      element.innerHTML = original;
    },
  };
}

/**
 * Premium word-reveal timeline. Wraps each word in an overflow:hidden mask
 * then animates the words upward into view sequentially.
 */
export function wordRevealTimeline(
  element: Element,
  opts: {
    tl?: gsap.core.Timeline;
    position?: string | number;
    stagger?: number;
    duration?: number;
    yPercent?: number;
  } = {},
): { tl: gsap.core.Timeline; cleanup: () => void } {
  const { tl = gsap.timeline({ paused: true }), position = 0, stagger = 0.08, duration = 0.75, yPercent = 110 } = opts;

  const { words, restore } = splitIntoWords(element);

  // Wrap each word in an overflow-hidden mask span
  words.forEach((word) => {
    const wrapper = document.createElement("span");
    wrapper.className = "word-mask";
    wrapper.style.display = "inline-block";
    wrapper.style.overflow = "hidden";
    wrapper.style.verticalAlign = "bottom";
    word.parentNode?.insertBefore(wrapper, word);
    wrapper.appendChild(word);
  });

  tl.from(
    words,
    {
      yPercent,
      opacity: 0,
      duration,
      stagger,
      ease: EASE.outStrong,
      clearProps: "transform,opacity",
    },
    position,
  );

  return {
    tl,
    cleanup: () => {
      restore();
    },
  };
}
