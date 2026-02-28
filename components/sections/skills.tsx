"use client";

import { useLanguage } from "@/context/language-context";

interface SkillCategory {
  titleKey: "programming" | "libraries" | "databases" | "soft";
  items: string[];
}

const skillCategories: SkillCategory[] = [
  {
    titleKey: "programming",
    items: ["python", "cpp", "java"],
  },
  {
    titleKey: "libraries",
    items: ["pandas", "numpy", "sklearn", "matplotlib", "seaborn", "git", "github"],
  },
  {
    titleKey: "databases",
    items: ["sql"],
  },
  {
    titleKey: "soft",
    items: ["problem_solving", "continuous_learning", "teamwork", "communication"],
  },
];

export function SkillsSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section id="skills" className="py-20 px-4 md:py-28 bg-secondary/30">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className={`mb-12 text-center ${isArabic ? "text-dir-rtl" : ""}`}>
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            {t.skills.heading}
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            {t.skills.subtitle}
          </p>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-primary" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.titleKey}
              className={`rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg ${
                isArabic ? "text-dir-rtl" : ""
              }`}
            >
              <h3 className="mb-4 text-lg font-semibold text-foreground">
                {t.skills.categories[category.titleKey]}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
                  >
                    {t.skills.items[item as keyof typeof t.skills.items]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
