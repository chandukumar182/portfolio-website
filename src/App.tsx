/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection, EducationSection } from './components/AboutEducation';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection, Footer, ResumeSection } from './components/ResumeContact';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070709] text-[#F4F4F6]">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
