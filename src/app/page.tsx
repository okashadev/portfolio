import { AboutSection } from "@/components/landing/AboutSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { ExperienceSection } from "@/components/landing/ExperienceSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProjectsSection } from "@/components/landing/ProjectsSection";
import { SkillsSection } from "@/components/landing/SkillsSection";
import { Footer } from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-cyan-500 selection:text-black relative overflow-x-hidden flex flex-col justify-between font-sans scroll-smooth">
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-10 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px] pointer-events-none z-0" />

      <Navbar />

      <main className="relative z-10 pt-20 sm:pt-24 flex-1">
        <HeroSection />

        <AboutSection />

        <ProjectsSection />

        <SkillsSection />

        <ExperienceSection />

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
