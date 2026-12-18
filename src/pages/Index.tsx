import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import VisionSection from "@/components/VisionSection";
import ContactSection from "@/components/ContactSection";
import EducationSection from "@/components/EducationSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <VisionSection />
      <ContactSection />
      <footer className="border-t border-border py-8">
        <div className="container mx-auto flex max-w-6xl flex-col gap-5 px-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading font-medium text-foreground">Daniel George Agbo</p>
            <p className="mt-1 text-xs">Founder &amp; CEO · Technology Entrepreneur · Product Builder</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="https://linkedin.com/in/daniel-agbo-a03a23281" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">LinkedIn</a>
            <a href="https://x.com/0xbeastbillion" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">X</a>
            <a href="https://t.me/Beastbillion" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">Telegram</a>
          </div>
          <p className="text-xs">© {new Date().getFullYear()} Daniel George Agbo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
