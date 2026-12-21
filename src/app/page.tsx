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
import { getProfileData, getAllProjects, getAchievements, getSocialLinks } from "@/lib/content";

export default function Home() {
  const personalInfo = getProfileData('Personal Information.md');
  const aboutData = getProfileData('About Me.md');
  const skillsData = getProfileData('Skills.md');
  const expData = getProfileData('Experience.md');
  const eduData = getProfileData('Education.md');
  const socialLinks = getSocialLinks();
  const achievements = getAchievements();
  const projects = getAllProjects();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero personalInfo={personalInfo} />
      <About aboutData={aboutData} />
      <Skills skillsData={skillsData} />
      <Experience expData={expData} />
      <Education eduData={eduData} />
      <Projects projects={projects} />
      <Achievements achievements={achievements} />
      <ResumePreview />
      <Contact links={socialLinks} />
      <Footer />
    </main>
  );
}
