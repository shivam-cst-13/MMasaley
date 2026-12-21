import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BrandLockup } from "@/components/ui/BrandLockup";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { contactInfo, footerDiscover, footerLegal, footerShop, type FooterLink } from "@/data/site";

function LinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title} data-reveal-item>
      <h2 className="border-b border-ivory/15 pb-2.5 font-serif text-lg font-semibold text-ivory">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="group inline-flex items-center gap-1.5 text-[0.8125rem] text-gold-soft/90 transition-colors hover:text-ivory">
              <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-2.5" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com", path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" },
  { name: "Facebook", href: "https://facebook.com", path: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" },
  { name: "YouTube", href: "https://youtube.com", path: "M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.25v-6.5L15.5 12 10 15.25Z" },
  { name: "X", href: "https://x.com", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
];

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-forest-deep text-ivory">
      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
      <div className="container-page pb-8 pt-14 sm:pt-16">
        <RevealAnimation selector="[data-reveal-item]" stagger={0.09} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.85fr_1.25fr] lg:gap-12">
          <div data-reveal-item>
            <BrandLockup tone="dark" />
            <p className="mt-5 text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-gold">Pure by origin. Premium by choice.</p>
            <p className="mt-3 max-w-xs text-[0.8125rem] leading-relaxed text-ivory/75">
              Single-origin dry fruits, aromatic whole spices, heirloom masala blends, and luxury gift hampers crafted by {contactInfo.parent}.
            </p>
            <ul className="mt-5 space-y-2 text-xs text-ivory/75">
              <li className="flex items-start gap-2"><MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-gold" /><span>{contactInfo.address}</span></li>
              <li className="flex items-center gap-2"><Phone aria-hidden="true" className="size-3.5 shrink-0 text-gold" /><a href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`} className="hover:text-ivory">{contactInfo.phone}</a></li>
              <li className="flex items-center gap-2"><Mail aria-hidden="true" className="size-3.5 shrink-0 text-gold" /><a href={`mailto:${contactInfo.email}`} className="hover:text-ivory">{contactInfo.email}</a></li>
              <li className="flex items-center gap-2"><Clock aria-hidden="true" className="size-3.5 shrink-0 text-gold" /><span>{contactInfo.hours}</span></li>
            </ul>
            <div className="mt-5 flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={social.name} className="grid size-9 place-items-center rounded-full border border-ivory/20 bg-ivory/5 text-gold-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest-deep">
                  <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true"><path d={social.path} /></svg>
                </a>
              ))}
            </div>
          </div>

          <LinkColumn title="Shop" links={footerShop} />
          <LinkColumn title="Discover" links={footerDiscover} />

          <div id="footer-newsletter" data-reveal-item>
            <h2 className="border-b border-ivory/15 pb-2.5 font-serif text-lg font-semibold text-ivory">The Apothecary Journal</h2>
            <p className="mb-4 mt-4 text-[0.8125rem] leading-relaxed text-ivory/75">
              Receive fresh harvest announcements, culinary recipes, and exclusive festive privileges.
            </p>
            <NewsletterForm tone="dark" />
            <p className="mt-3 text-xs text-ivory/60">Complimentary pan-India shipping on orders above ₹1,499.</p>
          </div>
        </RevealAnimation>

        <div className="mt-12 flex flex-col gap-4 border-t border-ivory/15 pt-6 text-xs text-ivory/65 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {contactInfo.brand}. A flagship brand by {contactInfo.parent}.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLegal.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-gold-soft/90 transition-colors hover:text-ivory">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
