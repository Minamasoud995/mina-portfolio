"use client";

import { useLanguage } from "@/context/language-context";
import { Layers, ExternalLink } from "lucide-react";

export function AchievementsSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section id="achievements" className="py-20 px-4 md:py-28 bg-secondary/30">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className={`mb-12 text-center ${isArabic ? "text-dir-rtl" : ""}`}>
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            {t.achievements.heading}
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            {t.achievements.subtitle}
          </p>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-primary" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {t.achievements.items.map((item, idx) => (
            <div
              key={idx}
              className={`group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg ${
                isArabic ? "text-dir-rtl" : ""
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Layers className="h-5 w-5" />
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <h3 className="mb-1 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mb-3 text-xs font-medium text-primary" dir="ltr">
                {item.tech}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
