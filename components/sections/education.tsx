"use client";

import { useLanguage } from "@/context/language-context";
import { GraduationCap, BookOpen } from "lucide-react";

export function EducationSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section id="education" className="py-20 px-4 md:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className={`mb-12 text-center ${isArabic ? "text-dir-rtl" : ""}`}>
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            {t.education.heading}
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            {t.education.subtitle}
          </p>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-primary" />
        </div>

        <div className="mx-auto max-w-2xl">
          {t.education.items.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-5 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg ${
                isArabic ? "text-dir-rtl" : ""
              }`}
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-1 font-medium text-primary">
                  {item.institution}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.period}
                </p>
                <div className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item.focus}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
