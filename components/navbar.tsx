"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/context/language-context";
import { Menu, X, Sun, Moon, Globe } from "lucide-react";

const navSections = [
  "about",
  "skills",
  "experience",
  "services",
  "education",
  "achievements",
  "testimonials",
] as const;

export function Navbar() {
  const { t, toggleLang, lang, isArabic } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <a
          href="#hero"
          className="text-lg font-bold text-foreground tracking-tight"
          onClick={() => setMobileOpen(false)}
        >
          {"<"}
          <span className="text-primary">MM</span>
          {" />"}
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {navSections.map((key) => (
            <button
              key={key}
              onClick={() => handleNavClick(key)}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
            >
              {t.nav[key]}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
            aria-label="Toggle language"
          >
            <Globe className="h-4 w-4" />
            <span>{lang === "en" ? "AR" : "EN"}</span>
          </button>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[57px] z-40 bg-background/95 backdrop-blur-md lg:hidden">
          <div className="flex flex-col items-center gap-2 px-6 pt-8">
            {navSections.map((key) => (
              <button
                key={key}
                onClick={() => handleNavClick(key)}
                className={`w-full rounded-lg px-4 py-3 text-center text-base font-medium text-foreground transition-colors hover:bg-secondary ${
                  isArabic ? "text-dir-rtl" : ""
                }`}
              >
                {t.nav[key]}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
