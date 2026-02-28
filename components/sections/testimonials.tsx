"use client";

import { useLanguage } from "@/context/language-context";
import { Quote } from "lucide-react";

export function TestimonialsSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section id="testimonials" className="py-20 px-4 md:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className={`mb-12 text-center ${isArabic ? "text-dir-rtl" : ""}`}>
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            {t.testimonials.heading}
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            {t.testimonials.subtitle}
          </p>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-primary" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg ${
                isArabic ? "text-dir-rtl" : ""
              }`}
            >
              <Quote className="mb-4 h-8 w-8 text-primary/30" />
              <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground italic">
                {'"'}{item.quote}{'"'}
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{item.author}</p>
                <p className="text-xs text-muted-foreground">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
