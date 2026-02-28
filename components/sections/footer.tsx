"use client";

import { useLanguage } from "@/context/language-context";
import { Github, Linkedin, Facebook, Instagram, Mail, ArrowUp } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/Minamasoud995", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/mina-karas", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/mina.boles.433811", label: "Facebook" },
];

export function Footer() {
  const { t, isArabic } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border">
      {/* CTA Section */}
      <div className="py-16 px-4 md:py-20">
        <div className={`mx-auto max-w-2xl text-center ${isArabic ? "text-dir-rtl" : ""}`}>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            {t.footer.cta_heading}
          </h2>
          <p className="mb-8 text-muted-foreground leading-relaxed">
            {t.footer.cta_description}
          </p>
          <a
            href="mailto:minamasoud995@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 hover:scale-105"
          >
            <Mail className="h-4 w-4" />
            {t.footer.cta_button}
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border px-4 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className={`text-sm text-muted-foreground ${isArabic ? "text-dir-rtl" : ""}`}>
            {t.footer.copyright}
          </p>

          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-primary hover:bg-primary/5"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary hover:border-primary"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
