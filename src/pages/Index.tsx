import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import VisionSection from "@/components/VisionSection";
import BuildingSection from "@/components/BuildingSection";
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
      <BuildingSection />
      <ContactSection />
      <footer className="border-t border-border py-8">
        <div className="container mx-auto flex max-w-6xl flex-col gap-2 px-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-heading font-medium text-foreground">Daniel George Agbo <span className="font-normal text-muted-foreground">· Founder &amp; CEO · Technology Entrepreneur</span></p>
          <p>© {new Date().getFullYear()} Daniel George Agbo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
