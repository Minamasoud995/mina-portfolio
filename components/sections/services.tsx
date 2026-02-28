"use client";

import { useLanguage } from "@/context/language-context";
import { Brain, BarChart3, Cpu, Code2 } from "lucide-react";

const serviceIcons = [Brain, BarChart3, Cpu, Code2];

export function ServicesSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section id="services" className="py-20 px-4 md:py-28 bg-secondary/30">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className={`mb-12 text-center ${isArabic ? "text-dir-rtl" : ""}`}>
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            {t.services.heading}
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            {t.services.subtitle}
          </p>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-primary" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((service, idx) => {
            const Icon = serviceIcons[idx];
            return (
              <div
                key={idx}
                className={`group flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg ${
                  isArabic ? "text-dir-rtl" : ""
                }`}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
