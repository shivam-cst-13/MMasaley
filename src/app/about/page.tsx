import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, FlaskConical, Globe2, HeartHandshake, Leaf, Mail, MapPin, PackageCheck, Phone, ShieldCheck, Sparkles, ThermometerSnowflake } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { WordReveal } from "@/components/ui/WordReveal";
import { images } from "@/data/images";
import { contactInfo, routes } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us — Brand Story, Sourcing & Quality | Mewa Masaley",
  description: "Discover the heritage of Mewa Masaley by Dhanvi Enterprises: single-origin sourcing, cold-grinding spice craftsmanship, hygiene standards, and our commitment to purity.",
};

const stats = [
  { value: "40+", label: "Curated Signature Reserves" },
  { value: "14+", label: "Harvest Regions Across India & Beyond" },
  { value: "< 10°C", label: "Cold-Grinding Spice Mill Temperature" },
  { value: "0%", label: "Artificial Colours, Fillers or Polish" },
];

const sourcingRegions = [
  { region: "Kashmir & Pampore Valley", speciality: "Mamra Almonds, Snow-White Walnuts & Grade A++ Mogra Saffron", detail: "Hand-harvested from high-altitude orchards and saffron meadows, sun-cured naturally to preserve essential oils and crocin potency." },
  { region: "Idukki & Wayanad, Kerala", speciality: "8mm Bold Green Cardamom & Tellicherry Black Pepper", detail: "Shade-grown rainforest spices harvested at peak ripeness and sealed immediately to lock in emerald colour and vivid aroma." },
  { region: "Meghalaya & Tamil Nadu", speciality: "7.5%+ Lakadong Turmeric, Salem & Erode GI Haldi", detail: "Whole mother rhizomes selected for extraordinary natural curcumin levels and warm earthy brightness." },
  { region: "Guntur, Byadgi & Unjha", speciality: "Crimson Chillies, Sortex Cumin & Kota Coriander", detail: "India's legendary spice mandis — directly partnered with trusted farming collectives for traceable, pesticide-tested lots." },
  { region: "Goa, Mangalore & Iran", speciality: "W180 King Cashews, Akbari Pistachios & Afghan Anjeer", detail: "Unbroken jumbo kernel grades sorted by hand for uniform ivory colour, natural sweetness, and crisp bite." },
  { region: "Al-Madinah & Jordan Valley", speciality: "Authentic Ajwa, Royal Jumbo Medjool & Mazafati Dates", detail: "Naturally moist oasis harvests shipped in temperature-regulated transit with zero added glucose or sugar syrup." },
];

const hygieneStandards = [
  { step: "01", icon: Globe2, title: "Direct Terroir Selection", text: "Every harvest batch is cupped, cracked, and inspected at origin before entering our apothecary supply chain." },
  { step: "02", icon: ThermometerSnowflake, title: "Cold-Grinding Technology", text: "Ground spices are milled below 10°C so volatile aromatic oils never scorch — delivering twice the aroma per spoonful." },
  { step: "03", icon: FlaskConical, title: "FSSAI Lab Verification", text: "Every lot undergoes strict moisture, aflatoxin, pesticide residue, and oil-content testing before packing." },
  { step: "04", icon: PackageCheck, title: "Nitrogen-Flushed Freshness", text: "Multi-layer moisture-barrier pouches and UV-safe glass jars lock out humidity and keep kernels crisp for months." },
];

const whyChooseUs = [
  { icon: ShieldCheck, title: "Uncompromising Purity", text: "No spent spice husks, no starch fillers, no synthetic red dye, and no chemical bleaching on nuts." },
  { icon: Leaf, title: "Peak Seasonal Freshness", text: "Small-batch rotation means your dry fruits and masale never sit in warm warehouse shelves for years." },
  { icon: Award, title: "Heirloom Culinary Recipes", text: "Our blended masalas follow authentic regional spice ratios perfected across Old Delhi and Lucknow kitchens." },
  { icon: HeartHandshake, title: "Ethical Farmer Partnerships", text: "Fair harvest-gate sourcing rewards orchard growers who prioritize soil health and heirloom crops." },
  { icon: Sparkles, title: "Gift-Ready Luxury Craft", text: "From everyday pantry pouches to bespoke gold-foiled festive chests, every detail feels celebratory." },
  { icon: CheckCircle2, title: "Transparent Grading", text: "Exact kernel counts (W180, 8mm Bold, 23/25 Nonpareil, 7.5% Curcumin) clearly stated on every pack." },
];

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      <section className="on-dark relative overflow-hidden bg-forest py-20 text-ivory sm:py-28">
        <div aria-hidden="true" className="paper-grain pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-gold/[0.06] blur-3xl" />
        <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-2 text-gold"><Sparkles aria-hidden="true" className="size-3.5" /> About Mewa Masaley · By Dhanvi Enterprises</p>
            <WordReveal as="h1" className="display-hero text-ivory" stagger={0.07}>Pure by origin. Crafted for generations.</WordReveal>
            <p className="body-copy mt-6 max-w-xl text-ivory/80">
              Born from India&apos;s timeless spice-route heritage, Mewa Masaley brings orchard-direct dry fruits and intensely aromatic whole and blended spices straight to modern kitchens and royal celebrations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={routes.dryFruits} className="btn btn-gold">Explore Dry Fruits <ArrowRight aria-hidden="true" className="size-4" /></Link>
              <Link href={routes.masale} className="btn btn-ghost-light">Explore Masale</Link>
            </div>
          </div>
          <div className="relative">
            <span aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border border-gold/35" />
            <MediaImage src={images.spices.src} alt="Mewa Masaley heritage spices and brass mortar" preload sizes="(min-width: 1024px) 540px, 92vw" className="relative aspect-[4/3] w-full rounded-2xl border border-ivory/15 shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-10">
        <RevealAnimation selector="[data-reveal-item]" stagger={0.08} className="container-page grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-reveal-item className="text-center">
              <p className="font-serif text-3xl font-semibold text-forest-deep sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-muted">{s.label}</p>
            </div>
          ))}
        </RevealAnimation>
      </section>

      <section className="section-y">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <RevealAnimation className="grid grid-cols-2 gap-4">
            <MediaImage src={images.dryFruitsFeature.main.src} alt="Curated dry fruits platter" sizes="(min-width: 1024px) 300px, 48vw" className="aspect-[3/4] w-full rounded-2xl border border-line shadow-md" />
            <div className="mt-8 space-y-4">
              <MediaImage src={images.products.saffron.src} alt="Kashmiri saffron strands" sizes="(min-width: 1024px) 300px, 48vw" className="aspect-square w-full rounded-2xl border border-line shadow-md" />
              <MediaImage src={images.gifting.src} alt="Mewa Masaley royal gift hamper" sizes="(min-width: 1024px) 300px, 48vw" className="aspect-[4/3] w-full rounded-2xl border border-line shadow-md" />
            </div>
          </RevealAnimation>

          <RevealAnimation selector="[data-reveal-item]">
            <p data-reveal-item className="eyebrow mb-3">Our Heritage &amp; Philosophy</p>
            <WordReveal as="h2" className="display-section text-forest-deep" stagger={0.06}>A modern Indian apothecary rooted in honest provenance.</WordReveal>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p data-reveal-item>In every Indian home, the aroma of freshly roasted cumin or a handful of sweet Kashmiri almonds is tied to warmth, hospitality, and care. Yet mass-market shelves often dilute these treasured ingredients with oil-extracted spices, mixed nut grades, and artificial colour.</p>
              <p data-reveal-item>Mewa Masaley — a flagship creation of <strong className="text-forest-deep">Dhanvi Enterprises</strong> — was founded to restore complete trust to the Indian pantry. We pair centuries-old spice-merchant intuition with modern cold-milling and lab-verified freshness standards.</p>
              <p data-reveal-item>Whether you are simmering a Sunday Awadhi biryani, preparing daily soaked Mamra almonds for your family, or presenting a wedding gift chest, every Mewa Masaley pack delivers unmistakable origin flavour.</p>
            </div>
          </RevealAnimation>
        </div>
      </section>

      <section id="sourcing" className="border-y border-line bg-surface section-y">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-3">Sourcing &amp; Harvest Traceability</p>
            <WordReveal as="h2" className="display-section text-forest-deep" stagger={0.06}>Sourced directly from celebrated growing regions</WordReveal>
            <p className="body-copy mt-4">Great flavour cannot be engineered in a factory — it begins with soil, altitude, rainfall, and harvest timing.</p>
          </div>
          <RevealAnimation selector="[data-reveal-item]" stagger={0.08} className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sourcingRegions.map((item) => (
              <article key={item.region} data-reveal-item className="card-premium flex flex-col p-6">
                <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold-deep"><MapPin aria-hidden="true" className="size-3.5" /> {item.region}</span>
                <h3 className="mt-2.5 font-serif text-xl font-semibold text-forest-deep">{item.speciality}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.detail}</p>
              </article>
            ))}
          </RevealAnimation>
        </div>
      </section>

      <section id="quality" className="on-dark relative overflow-hidden bg-forest-deep py-16 text-ivory sm:py-24">
        <div className="container-page relative">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3 text-gold">Quality &amp; Hygiene Standards</p>
            <WordReveal as="h2" className="display-section text-ivory" stagger={0.06}>Four-stage craft from harvest to airtight seal</WordReveal>
          </div>
          <RevealAnimation selector="[data-reveal-item]" stagger={0.1} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hygieneStandards.map(({ step, icon: Icon, title, text }) => (
              <div key={step} data-reveal-item className="rounded-2xl border border-gold/25 bg-forest/70 p-6 backdrop-blur-xs">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold"><Icon aria-hidden="true" className="size-5" /></span>
                  <span className="font-serif text-3xl font-medium text-gold/35">{step}</span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-ivory">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{text}</p>
              </div>
            ))}
          </RevealAnimation>
        </div>
      </section>

      <section className="section-y bg-ivory">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-3">The Mewa Masaley Promise</p>
            <WordReveal as="h2" className="display-section text-forest-deep" stagger={0.06}>Why discerning households choose us</WordReveal>
          </div>
          <RevealAnimation selector="[data-reveal-item]" stagger={0.08} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map(({ icon: Icon, title, text }) => (
              <div key={title} data-reveal-item className="rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md">
                <span className="grid size-11 place-items-center rounded-lg border border-gold/35 bg-ivory text-gold-deep"><Icon aria-hidden="true" className="size-5" /></span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-forest-deep">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </RevealAnimation>
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-surface py-16">
        <div className="container-page">
          <div className="on-dark flex flex-col justify-between gap-8 rounded-2xl border border-gold/30 bg-gradient-to-br from-forest via-forest-deep to-espresso p-8 text-ivory shadow-xl sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="eyebrow text-gold">Concierge &amp; Bulk Gifting</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-ivory sm:text-4xl">Questions, wedding hampers, or corporate orders?</h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80">Reach our team directly for bespoke festive hampers, wholesale spice sourcing, or product guidance.</p>
              <div className="mt-5 flex flex-wrap gap-5 text-xs text-gold-soft">
                <span className="inline-flex items-center gap-1.5"><Phone aria-hidden="true" className="size-3.5 text-gold" /> {contactInfo.phone}</span>
                <span className="inline-flex items-center gap-1.5"><Mail aria-hidden="true" className="size-3.5 text-gold" /> {contactInfo.email}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={routes.products} className="btn btn-gold">Browse Full Catalogue <ArrowRight aria-hidden="true" className="size-4" /></Link>
              <Link href={routes.cart} className="btn btn-ghost-light">View Cart</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
