import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";
import { routes } from "@/data/site";
import { cn } from "@/lib/utils";

type BrandLockupProps = {
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Official logo (public/images/MM_Branding.png) shown without a frame beside
 * the MewaMasale wordmark.
 */
export function BrandLockup({ tone = "light", className }: BrandLockupProps) {
  const dark = tone === "dark";
  return (
    <Link
      href={routes.home}
      aria-label="MewaMasale by Dhanvi Enterprises — back to top"
      className={cn("flex min-w-0 items-center gap-2.5 sm:gap-3", className)}
    >
      <span className="relative block size-15 shrink-0 min-[360px]:size-16 sm:size-18 lg:size-20">
        <Image
          src={images.logo}
          alt=""
          fill
          sizes="80px"
          unoptimized
          className="object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.1875rem] font-semibold tracking-tight sm:text-[1.375rem]",
            dark ? "text-ivory" : "text-forest",
          )}
        >
          MewaMasale
        </span>
        <span
          className={cn(
            "mt-1 hidden text-[0.5625rem] font-medium uppercase tracking-[0.2em] min-[400px]:block",
            dark ? "text-gold" : "text-muted",
          )}
        >
          By Dhanvi Enterprises
        </span>
      </span>
    </Link>
  );
}
