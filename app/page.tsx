import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { ExperienceSection } from "@/components/sections/experience";
import { ServicesSection } from "@/components/sections/services";
import { EducationSection } from "@/components/sections/education";
import { AchievementsSection } from "@/components/sections/achievements";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { Footer } from "@/components/sections/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ServicesSection />
        <EducationSection />
        <AchievementsSection />
        <TestimonialsSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
