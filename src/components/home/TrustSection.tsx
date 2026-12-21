import { BadgeCheck, Gift, Headset, LockKeyhole } from "lucide-react";
import { RevealAnimation } from "@/components/ui/RevealAnimation";

const items = [
  {
    icon: BadgeCheck,
    title: "Carefully Selected",
    text: "Ingredient selection guided by quality and provenance.",
  },
  {
    icon: Gift,
    title: "Gift-Ready Packaging",
    text: "Thoughtful presentation for celebrations and special occasions.",
  },
  {
    icon: LockKeyhole,
    title: "Secure Checkout",
    text: "Checkout security and payment options will be integrated with the commerce backend.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    text: "Assistance for product queries and gifting enquiries.",
  },
];

export function TrustSection() {
  return (
    <section
      aria-label="Why MewaMasale"
      className="border-y border-line bg-surface py-10 sm:py-12"
    >
      <RevealAnimation
        selector="[data-reveal-item]"
        stagger={0.1}
        className="container-page grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
      >
        {items.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            data-reveal-item
            className="group flex items-start gap-3.5 rounded-xl p-2 transition-colors duration-300 hover:bg-ivory/70"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-gold/35 bg-ivory text-gold-deep shadow-xs transition-all duration-300 group-hover:border-gold group-hover:bg-gold/10">
              <Icon aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="font-serif text-[1.0625rem] font-semibold text-forest-deep">{title}</h3>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted">{text}</p>
            </div>
          </div>
        ))}
      </RevealAnimation>
    </section>
  );
}
