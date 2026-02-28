"use client";

import { useLanguage } from "@/context/language-context";
import { Code, Database, Brain, TrendingUp } from "lucide-react";

const stats = [
  { key: "projects" as const, value: "4+", icon: Code },
  { key: "accuracy" as const, value: "8%", icon: TrendingUp },
  { key: "data" as const, value: "10K+", icon: Database },
];

export function AboutSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section id="about" className="py-20 px-4 md:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className={`mb-12 text-center ${isArabic ? "text-dir-rtl" : ""}`}>
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            {t.about.heading}
          </h2>
          <div className="mx-auto h-1 w-12 rounded-full bg-primary" />
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Avatar area */}
          <div className="flex items-center justify-center lg:col-span-2">
            <div className="relative">
              <div className="flex h-56 w-56 items-center justify-center rounded-2xl bg-primary/10 sm:h-64 sm:w-64">
                <Brain className="h-24 w-24 text-primary" />
              </div>
              <div className="absolute -bottom-3 -right-3 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className={`lg:col-span-3 ${isArabic ? "text-dir-rtl" : ""}`}>
            <p className="mb-8 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.about.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map(({ key, value, icon: Icon }) => (
                <div
                  key={key}
                  className="flex flex-col items-center rounded-xl border border-border bg-card p-4 text-center transition-all hover:border-primary/30 hover:shadow-md"
                >
                  <Icon className="mb-2 h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground">
                    {value}
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground">
                    {t.about.stats[key]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
