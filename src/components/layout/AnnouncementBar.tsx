"use client";

import { useRef } from "react";
import { BadgeCheck } from "lucide-react";
import { EASE, MOTION_OK, gsap, useGSAP } from "@/lib/animations";
import { announcement } from "@/data/site";

export function AnnouncementBar() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(ref.current, {
          opacity: 0,
          y: -10,
          duration: 0.7,
          ease: EASE.out,
          clearProps: "transform,opacity",
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="on-dark bg-forest-deep text-ivory">
      <div className="container-page grid grid-cols-1 items-center gap-x-6 py-2 text-center md:grid-cols-[1fr_auto_1fr]">
        <p className="hidden items-center gap-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-gold md:flex">
          <BadgeCheck aria-hidden="true" className="size-3.5" />
          {announcement.left}
        </p>
        <p className="text-[0.6875rem] tracking-wide text-ivory/90">
          <span className="hidden md:inline">
            <span className="text-gold">Festive Harvest</span>
            {announcement.center.replace("Festive Harvest", "")}
          </span>
          <span className="md:hidden">
            <span className="text-gold">Festive Harvest</span> —{" "}
            {announcement.centerShort}
          </span>
        </p>
        <p className="hidden text-right text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-gold md:block">
          {announcement.right}
        </p>
      </div>
    </div>
  );
}
