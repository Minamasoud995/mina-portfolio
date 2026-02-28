"use client";

import { useLanguage } from "@/context/language-context";
import { Github, Linkedin, Facebook, Instagram, Mail, Phone, ArrowDown } from "lucide-react";

const socials = [
  {
    icon: Github,
    href: "https://github.com/Minamasoud995",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/mina-karas",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/",
    label: "Instagram",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/mina.boles.433811",
    label: "Facebook",
  },
];

export function HeroSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-primary/3 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Greeting */}
        <p
          className={`mb-3 text-sm font-medium tracking-widest uppercase text-primary ${
            isArabic ? "text-dir-rtl" : ""
          }`}
        >
          {t.hero.greeting}
        </p>

        {/* Name */}
        <h1
          className={`mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance ${
            isArabic ? "text-dir-rtl font-[var(--font-cairo)]" : ""
          }`}
        >
          {t.hero.name}
        </h1>

        {/* Title */}
        <p
          className={`mb-6 text-lg font-medium text-primary sm:text-xl md:text-2xl ${
            isArabic ? "text-dir-rtl" : ""
          }`}
        >
          {t.hero.title}
        </p>

        {/* Subtitle */}
        <p
          className={`mx-auto mb-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg ${
            isArabic ? "text-dir-rtl" : ""
          }`}
        >
          {t.hero.subtitle}
        </p>

        {/* Contact info */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <a
            href={`mailto:${t.contact.email}`}
            className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 transition-colors hover:bg-primary/10 hover:text-primary"
          >
            <Mail className="h-4 w-4" />
            <span>{t.contact.email}</span>
          </a>
          <a
            href={`tel:${t.contact.phone}`}
            className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 transition-colors hover:bg-primary/10 hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            <span dir="ltr">{t.contact.phone}</span>
          </a>
        </div>

        {/* Social links */}
        <div className="mb-10 flex items-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary hover:bg-primary/5 hover:scale-110"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 hover:scale-105"
          >
            {t.hero.cta}
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <ArrowDown className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
}
