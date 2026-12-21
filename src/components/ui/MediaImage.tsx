"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type MediaImageProps = {
  src: string;
  alt: string;
  sizes: string;
  /** Classes for the positioned wrapper (set its size / aspect ratio here). */
  className?: string;
  /** Classes for the <img> itself (e.g. hover zoom, object position). */
  imageClassName?: string;
  /** Use for the one above-the-fold hero image. */
  preload?: boolean;
  loading?: "eager" | "lazy";
};

/**
 * next/image in `fill` mode with an intentional tonal fallback, so a missing
 * or failed file never shows a broken-image icon.
 */
export function MediaImage({
  src,
  alt,
  sizes,
  className,
  imageClassName,
  preload,
  loading,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-[#e9e0cb]", className)}>
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-end bg-gradient-to-br from-[#efe6d2] via-[#e3d6b8] to-[#d3c19a] p-4"
        >
          <span className="line-clamp-2 font-serif text-sm italic text-forest/60">
            {alt}
          </span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          loading={loading}
          onError={() => setFailed(true)}
          className={cn("object-cover", imageClassName)}
        />
      )}
    </div>
  );
}
