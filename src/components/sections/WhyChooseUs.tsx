"use client";

import { ShieldCheck, TrendingDown, Truck, MapPin, Headphones } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const featureIcons = [
  { icon: ShieldCheck, key: "verifiedQuality" },
  { icon: TrendingDown, key: "competitivePricing" },
  { icon: Truck, key: "reliableSupply" },
  { icon: MapPin, key: "locallySourced" },
  { icon: Headphones, key: "dedicatedSupport" },
] as const;

export function WhyChooseUs() {
  const { t } = useLanguage();
  return (
    <section className="pt-24 lg:pt-28 pb-12 lg:pb-16 bg-stone">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Centered Header Block */}
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-[12px] lg:text-[11px] font-medium tracking-[0.3em] uppercase text-gold-deep">
              {t.whyUs.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl lg:text-[44px] font-semibold text-primary font-[family-name:var(--font-display)] leading-tight">
              {t.whyUs.heading1}
              <br />
              {t.whyUs.heading2}
            </h2>
            <div className="gold-line mx-auto mt-6 max-w-[80px]" />
            <p className="mt-6 text-base text-ink-muted leading-relaxed">
              {t.whyUs.intro}
            </p>
          </div>
        </ScrollReveal>

        {/* Centered 5 Feature Pillars (3 top, 2 bottom on desktop) */}
        <StaggerChildren
          className="mt-14 lg:mt-16 flex flex-wrap justify-center gap-8"
          staggerDelay={0.08}
        >
          {featureIcons.map(({ icon: Icon, key }) => {
            const f = t.whyUs.features[key];
            return (
              <StaggerItem
                key={key}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)]"
              >
                <div className="group cursor-default text-center px-2">
                  <div className="w-12 h-12 mx-auto rounded-[var(--radius-sm)] bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                    <Icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="text-lg lg:text-xl font-semibold text-primary font-[family-name:var(--font-display)]">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-base text-ink-muted leading-relaxed max-w-xs mx-auto">
                    {f.desc}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
