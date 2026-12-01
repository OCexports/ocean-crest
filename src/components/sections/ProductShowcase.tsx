"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { HoverVideoMedia } from "@/components/products/HoverVideoMedia";
import { getProductBySlug } from "@/lib/constants/products";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const CARD_SIZES = "(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw";

// 12 flagship products: 4 Dehydrated Vegetables, 6 Spices, 2 Herbal & Wellness.
const featuredConfig: {
  slug: string;
  moq: string;
  color: string;
}[] = [
  {
    slug: "dehydrated-white-onion-flakes",
    moq: "MOQ 200 KG",
    color: "from-stone-900/40 via-stone-900/10 to-stone-950/80",
  },
  {
    slug: "dehydrated-white-onion-powder",
    moq: "MOQ 200 KG",
    color: "from-stone-900/40 via-stone-900/10 to-stone-950/80",
  },
  {
    slug: "dehydrated-garlic-flakes",
    moq: "MOQ 200 KG",
    color: "from-amber-900/30 via-amber-900/5 to-amber-950/75",
  },
  {
    slug: "dehydrated-garlic-powder",
    moq: "MOQ 200 KG",
    color: "from-yellow-900/30 via-yellow-900/5 to-yellow-950/75",
  },
  {
    slug: "turmeric-fingers-whole",
    moq: "MOQ 200 KG",
    color: "from-yellow-800/40 via-yellow-900/10 to-yellow-950/80",
  },
  {
    slug: "dehydrated-turmeric-powder",
    moq: "MOQ 200 KG",
    color: "from-amber-800/40 via-amber-900/10 to-amber-950/80",
  },
  {
    slug: "dehydrated-ginger-powder",
    moq: "MOQ 200 KG",
    color: "from-orange-900/30 via-orange-900/5 to-orange-950/75",
  },
  {
    slug: "byadgi-dried-red-chilli-crushed-flakes",
    moq: "MOQ 200 KG",
    color: "from-red-950/40 via-red-950/10 to-stone-950/80",
  },
  {
    slug: "ajwain-carom-seeds",
    moq: "MOQ 200 KG",
    color: "from-stone-900/40 via-stone-900/10 to-stone-950/80",
  },
  {
    slug: "kasuri-methi-dried-fenugreek-leaves",
    moq: "MOQ 200 KG",
    color: "from-emerald-950/35 via-emerald-950/10 to-stone-950/80",
  },
  {
    slug: "isabgol-whole-husk",
    moq: "MOQ 200 KG",
    color: "from-stone-900/40 via-stone-900/10 to-stone-950/80",
  },
  {
    slug: "ashwagandha-dried-whole-roots",
    moq: "MOQ 200 KG",
    color: "from-amber-950/35 via-amber-950/10 to-stone-950/80",
  },
];

const featured = featuredConfig.flatMap((entry) => {
  const product = getProductBySlug(entry.slug);
  return product ? [{ ...product, ...entry }] : [];
});

export function ProductShowcase() {
  const { t } = useLanguage();
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  return (
    <section className="py-28 lg:py-36 bg-stone">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div>
            <span className="text-[12px] lg:text-[11px] font-medium tracking-[0.3em] uppercase text-gold-deep">
              {t.productsSection.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl lg:text-5xl font-semibold text-primary font-[family-name:var(--font-display)]">
              {t.productsSection.heading}
            </h2>
            <div className="gold-line-left mt-4" />
          </div>
          <Link
            href="/products"
            className="mt-4 lg:mt-0 inline-flex items-center gap-2 text-sm font-medium text-gold-deep hover:text-gold transition-colors cursor-pointer"
          >
            {t.productsSection.viewAll} <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Symmetrical 12-card product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => {
            const pd = t.productData[product.slug];
            const name = pd?.name ?? product.name;
            const tag =
              pd?.category ??
              t.categoriesLabels[product.categorySlug as keyof typeof t.categoriesLabels] ??
              product.category;
            return (
            <ScrollReveal key={product.slug} delay={(i % 4) * 0.06}>
              <Link
                href={`/products/${product.slug}`}
                className="group block h-full"
                onMouseEnter={() => setHoveredSlug(product.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
              >
                <div className="relative aspect-square rounded-[var(--radius-lg)] overflow-hidden cursor-pointer shadow-card hover:shadow-card-hover transition-shadow duration-300">
                  <HoverVideoMedia
                    src={product.image}
                    video={product.video}
                    alt={name}
                    sizes={CARD_SIZES}
                    isHovered={hoveredSlug === product.slug}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${product.color} transition-opacity duration-300 group-hover:opacity-90 pointer-events-none`}
                  />

                  <div className="absolute top-4 left-4 right-14 z-10 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] lg:text-[9px] tracking-[0.16em] uppercase font-semibold px-2.5 py-1 rounded-full bg-gold/90 backdrop-blur-sm text-white border border-gold/30">
                      {tag}
                    </span>
                    <span className="text-[11px] lg:text-[9px] tracking-[0.14em] uppercase font-medium px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/90 border border-white/15">
                      {product.moq}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                    <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center shadow-gold">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                    <h3 className="text-lg lg:text-xl leading-snug font-semibold text-white font-[family-name:var(--font-display)]">
                      {name}
                    </h3>
                    <span className="inline-block mt-1 text-xs text-white/80 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                      {t.productsSection.viewDetails} {"→"}
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
