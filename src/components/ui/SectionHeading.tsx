import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WordReveal } from "@/components/ui/WordReveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
  /** Optional link shown on the right (left-aligned headings only). */
  action?: { label: string; href: string };
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  align = "center",
  action,
  id,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      data-reveal-item
      className={cn(
        centered
          ? "text-center"
          : "flex flex-wrap items-end justify-between gap-x-6 gap-y-3",
        className,
      )}
    >
      <div>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <WordReveal as="h2" id={id} className="display-section" stagger={0.07}>
          {title}
        </WordReveal>
      </div>
      {action && !centered ? (
        <Link href={action.href} className="link-arrow pb-1 text-forest">
          {action.label}
          <ArrowRight aria-hidden="true" className="size-4 text-gold-deep" />
        </Link>
      ) : null}
    </div>
  );
}
