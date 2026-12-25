import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { ResumePreview } from "@/components/sections/ResumePreview";
import { Contact } from "@/components/sections/Contact";
import {
  getProfileData,
  getProfileStats,
  getAllProjects,
  getAchievements,
  getSocialLinks,
} from "@/lib/content";

export default function Home() {
  const personalInfo = getProfileData("Personal Information.md");
  const aboutData = getProfileData("About Me.md");
  const skillsData = getProfileData("Skills.md");
  const expData = getProfileData("Experience.md");
  const eduData = getProfileData("Education.md");
  const stats = getProfileStats();
  const socialLinks = getSocialLinks();
  const achievements = getAchievements();
  const projects = getAllProjects();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        <Hero personalInfo={personalInfo} />
        <About aboutData={aboutData} stats={stats} />
        <Skills skillsData={skillsData} />
        <Experience expData={expData} />
        <Projects projects={projects} />
        <Education eduData={eduData} />
        <Achievements achievements={achievements} />
        <ResumePreview stats={stats} />
        <Contact links={socialLinks} stats={stats} />
      </main>
      <Footer />
    </div>
  );
}
