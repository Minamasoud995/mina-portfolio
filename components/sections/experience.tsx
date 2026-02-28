"use client";

import { useLanguage } from "@/context/language-context";
import { Briefcase, MapPin, Calendar, CheckCircle } from "lucide-react";

export function ExperienceSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section id="experience" className="py-20 px-4 md:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className={`mb-12 text-center ${isArabic ? "text-dir-rtl" : ""}`}>
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            {t.experience.heading}
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            {t.experience.subtitle}
          </p>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-primary" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute top-0 bottom-0 left-5 hidden w-0.5 bg-border md:block" />

          {t.experience.items.map((item, idx) => (
            <div key={idx} className="relative mb-8 md:ml-14">
              {/* Timeline dot */}
              <div className="absolute -left-[3.25rem] top-1 hidden h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground md:flex">
                <Briefcase className="h-4 w-4" />
              </div>

              <div
                className={`rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg ${
                  isArabic ? "text-dir-rtl" : ""
                }`}
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-primary font-medium">
                      {item.company}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      <span dir="ltr">{item.period}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="flex flex-col gap-2">
                  {item.achievements.map((achievement, aIdx) => (
                    <li
                      key={aIdx}
                      className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed"
                    >
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
